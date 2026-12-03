// The KitchenTable page object. It owns the practice state and every operation the
// page's own buttons and the agents' website_* tools use, so both follow one set of
// rules. No DOM access here: the page UI subscribes to changes and renders.
//
// Operations refuse bad input by returning {ok: false, reason, field} before changing
// anything, and throw only on unexpected failures.
import { CARDS, HELPLINES, LEVELS, REPLY_TYPES, SCENARIOS, SITE_FACTS, scenarioById } from "./content.js";
import { analyzeLines, checkRepairNote, coachCards, draftFeedback, scoreAnalysis } from "./coach.js";
import { checkUtterance, safetyReport } from "./safety.js";

const NOTES_KEY = "kitchentable-repair-notes-v1";
const MAX_LINES = 40;
const MAX_NOTES = 20;
// Chat messages that steer the session rather than practise it are not scored.
const COMMAND_RE = /^\s*(i opened|coach( me)?|debrief|score( me)?|time ?out|pause|stop( practice)?|end( practice)?|start|restart|again|help|switch|pick|choose|scenario|level|save|cool ninety|back)\b/i;

/**
 * Practice state for one browser tab.
 */
export class PracticeStore {
  /**
   * :param storage: Optional Storage-like object (sessionStorage) for the Repair Notes.
   */
  constructor(storage = null) {
    this.storage = storage;
    this.version = 0;
    this.scenarioId = null;
    this.level = 2;
    this.status = "idle"; // idle | roleplay | debrief
    this.mode = "assistant"; // assistant | offline
    this.lines = []; // [{who: "visitor"|"persona", text}]
    this.safety = { paused: false, matched: "" };
    this.lastFeedback = null;
    this.notes = this.loadNotes();
    this.listeners = new Set();
  }

  // ---- subscriptions ------------------------------------------------------

  /**
   * Call fn after every change.
   *
   * :param fn: Listener, called with the store.
   * :return: A function that removes the listener.
   */
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  changed() {
    this.version += 1;
    for (const fn of this.listeners) {
      try { fn(this); } catch (error) { console.error("KitchenTable render failed", error); }
    }
  }

  // ---- reads ----------------------------------------------------------------

  /** The visitor's practice lines, oldest first. */
  visitorLines() {
    return this.lines.filter((l) => l.who === "visitor").map((l) => l.text);
  }

  /** The active scenario object, or undefined. */
  scenario() {
    return this.scenarioId ? scenarioById(this.scenarioId) : undefined;
  }

  /** Live Four Sentences checklist for the active session. */
  liveChecklist() {
    const s = this.scenario();
    const a = analyzeLines(this.visitorLines(), s ? s.isNo : false);
    return { checks: a.checks, score: a.lineCount ? scoreAnalysis(a) : null, lineCount: a.lineCount, heat: a.heatLines.length > 0 };
  }

  /**
   * The state the agents read: scenarios, levels, the session, notes and page facts.
   * A plain JSON copy, never live objects.
   */
  getState() {
    const s = this.scenario();
    const live = this.liveChecklist();
    return {
      ok: true,
      version: this.version,
      site: { ...SITE_FACTS },
      scenarios: SCENARIOS.map((x) => ({
        id: x.id,
        number: x.number,
        title: x.title,
        goal: x.goal,
        persona: `${x.personaName}, ${x.personaRole}`,
        sayingNo: x.isNo,
      })),
      levels: Object.values(LEVELS).map((l) => ({ level: l.id, name: l.label })),
      session: {
        status: this.status,
        mode: this.mode,
        scenarioId: this.scenarioId,
        scenarioTitle: s ? s.title : null,
        level: this.scenarioId ? this.level : null,
        levelName: this.scenarioId ? LEVELS[this.level].label : null,
        visitorLines: live.lineCount,
        checklist: live.checks,
        liveScore: live.score,
      },
      safety: { paused: this.safety.paused },
      repairNotes: {
        count: this.notes.length,
        latest: this.notes.length ? { ...this.notes[0] } : null,
      },
      frameworks: Object.values(CARDS).map((c) => c.title),
    };
  }

  /**
   * The persona brief for one scenario and level (read-only).
   *
   * :param scenarioId: A scenario id.
   * :param level: 1, 2 or 3.
   */
  getScenario(scenarioId, level) {
    const s = scenarioById(scenarioId);
    if (!s) {
      return { ok: false, reason: `Unknown scenario "${scenarioId}".`, field: "scenarioId" };
    }
    const lv = LEVELS[level];
    if (!lv) {
      return { ok: false, reason: "Level must be 1 (gentle), 2 (realistic) or 3 (tough).", field: "level" };
    }
    return {
      ok: true,
      scenarioId: s.id,
      title: s.title,
      visitorGoal: s.goal,
      persona: { name: s.personaName, role: s.personaRole, background: s.background },
      sayingNo: s.isNo,
      openingLine: s.openingLine,
      level: { level: lv.id, name: lv.label, behaviour: lv.behaviour },
      replyStyles: { ...REPLY_TYPES },
      fairShareHint: s.fairShareHint || null,
    };
  }

  // ---- writes ---------------------------------------------------------------

  /**
   * Start practising a scenario at a level. Clears the previous session's lines.
   */
  openScenario(scenarioId, level, mode = "assistant") {
    if (this.safety.paused) {
      return { ok: false, reason: "Practice is paused for safety. The visitor must choose to continue on the page first." };
    }
    const brief = this.getScenario(scenarioId, level);
    if (!brief.ok) {
      return brief;
    }
    this.scenarioId = scenarioId;
    this.level = level;
    this.mode = mode === "offline" ? "offline" : "assistant";
    this.status = "roleplay";
    this.lines = [{ who: "persona", text: brief.openingLine }];
    this.lastFeedback = null;
    this.changed();
    return {
      ok: true,
      opened: { scenarioId, title: brief.title, level, levelName: brief.level.name },
      personaOpeningLine: `${brief.persona.name}: ${brief.openingLine}`,
      version: this.version,
    };
  }

  /** End the role-play and move to the debrief. */
  endPractice() {
    if (this.status !== "roleplay") {
      return { ok: false, reason: "No practice is running. Open a scenario first." };
    }
    this.status = "debrief";
    this.changed();
    return { ok: true, status: this.status, visitorLines: this.visitorLines().length, version: this.version };
  }

  /**
   * Record one visitor line typed or spoken during a role-play. Steering commands such
   * as "coach me" are not practice and are skipped.
   *
   * :return: True when the line was recorded.
   */
  recordVisitorLine(text) {
    const t = String(text || "").trim();
    if (this.status !== "roleplay" || !t || COMMAND_RE.test(t)) {
      return false;
    }
    this.lines.push({ who: "visitor", text: t.slice(0, 600) });
    this.lines = this.lines.slice(-MAX_LINES);
    this.changed();
    return true;
  }

  /** Record a persona line (offline mode, or a reply seen in the chat). */
  recordPersonaLine(text) {
    const t = String(text || "").trim();
    if (this.status !== "roleplay" || !t) {
      return false;
    }
    this.lines.push({ who: "persona", text: t.slice(0, 600) });
    this.lines = this.lines.slice(-MAX_LINES);
    this.changed();
    return true;
  }

  /**
   * The next scripted persona line for the no-key rehearsal.
   *
   * :return: The line, or null when the script is used up.
   */
  offlineReply() {
    const s = this.scenario();
    if (!s || this.status !== "roleplay") {
      return null;
    }
    const script = s.offlineLines[this.level] || [];
    const used = this.lines.filter((l) => l.who === "persona").length - 1; // minus the opening line
    return used < script.length ? script[used] : null;
  }

  /**
   * Deterministic coach feedback for the current or last session (read-only).
   */
  scorePractice() {
    const s = this.scenario();
    const lines = this.visitorLines();
    if (!s) {
      return { ok: false, reason: "No scenario has been practised yet. Open a scenario first." };
    }
    if (!lines.length) {
      return { ok: false, reason: "The visitor has not said any practice lines yet in this scenario." };
    }
    const draft = draftFeedback(lines, s);
    return {
      ok: true,
      ...draft,
      level: LEVELS[this.level].label,
      visitorLines: lines.slice(-12),
      cards: coachCards(s.isNo),
    };
  }

  /** Keep the latest feedback for the page's coach panel. */
  showFeedback(feedback) {
    this.lastFeedback = feedback;
    this.changed();
  }

  // ---- safety ---------------------------------------------------------------

  /** Deterministic crisis check (read-only). */
  checkSafety(text) {
    return safetyReport(text);
  }

  /**
   * Run the gate on a message before it goes anywhere. Fires the stop when needed.
   *
   * :return: {crisis, matched}.
   */
  gate(text) {
    const check = checkUtterance(text);
    if (check.crisis) {
      this.safety = { paused: true, matched: check.matched };
      if (this.status === "roleplay") {
        this.status = "idle";
      }
      this.changed();
    }
    return check;
  }

  /** The visitor chose to continue after reading the help lines. */
  resumeAfterSafety() {
    this.safety = { paused: false, matched: "" };
    this.changed();
    return { ok: true };
  }

  /** Help lines for the page. */
  helplines() {
    return HELPLINES.map((h) => ({ ...h }));
  }

  // ---- Repair Notes ---------------------------------------------------------

  /** Read-only check the confirmation dialog runs first. */
  checkRepairNote(args) {
    const check = checkRepairNote(args);
    if (check.ok && this.notes.length >= MAX_NOTES) {
      return { ok: false, reason: `The notebook holds ${MAX_NOTES} notes. Delete one on the page first.` };
    }
    return check;
  }

  /**
   * Save a Repair Note to this tab's notebook.
   */
  saveRepairNote(args) {
    const check = this.checkRepairNote(args);
    if (!check.ok) {
      return check;
    }
    const note = {
      id: `rn-${Date.now().toString(36)}-${this.notes.length + 1}`,
      savedAt: new Date().toISOString(),
      scenarioId: this.scenarioId,
      ...check.note,
      words: check.words,
    };
    this.notes = [note, ...this.notes];
    this.persistNotes();
    this.changed();
    return { ok: true, saved: { id: note.id, words: note.words }, count: this.notes.length };
  }

  /** Delete one note (page button only). */
  deleteRepairNote(id) {
    const before = this.notes.length;
    this.notes = this.notes.filter((n) => n.id !== id);
    if (this.notes.length === before) {
      return { ok: false, reason: "No note with that id." };
    }
    this.persistNotes();
    this.changed();
    return { ok: true, count: this.notes.length };
  }

  loadNotes() {
    try {
      const raw = this.storage ? JSON.parse(this.storage.getItem(NOTES_KEY) || "[]") : [];
      return Array.isArray(raw) ? raw.slice(0, MAX_NOTES) : [];
    } catch {
      return [];
    }
  }

  persistNotes() {
    try {
      if (this.storage) {
        this.storage.setItem(NOTES_KEY, JSON.stringify(this.notes));
      }
    } catch {
      // Storage can be blocked; the notes stay in memory for this page.
    }
  }
}
