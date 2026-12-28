// Deterministic crisis gate: the Hard Talks Coach safety rules (js/safety-rules.js) plus
// this site's first word list.
//
// The page runs it on every chat message BEFORE the message reaches any agent or AI
// provider, and the safety_guard agent can call it through website_check_safety. It is
// a list of word patterns, so no prompt can talk it out of firing. It leans towards
// false alarms, because a pause is one click to undo, and it still misses real danger,
// mostly indirect wording. README.md ("Safety") has the measured rates.
//
// This is a practice tool, not therapy, crisis care or financial advice.
import { HELPLINES } from "./content.js";
import * as RULES from "./safety-rules.js";

const re = (source) => new RegExp(source);
const mapValues = (table) => Object.entries(table).map(([cat, list]) => [cat, list.map(re)]);
const FIXES = RULES.FIXES.map(([source, to]) => [new RegExp(source, "g"), to]);
const BLANKS = [...RULES.DENIALS, ...RULES.IDIOMS].map((source) => new RegExp(source, "g"));
const STRONG = mapValues(RULES.STRONG);
const WEAK = mapValues(RULES.WEAK);
const COMBOS = RULES.COMBOS.map(([cat, level, groups, cancel]) => ({ cat, level, groups: groups.map(re), cancel: cancel ? re(cancel) : null }));
const SIGNALS = RULES.SIGNALS.map(re);
const PAST = re(RULES.PAST);
const NOW = re(RULES.NOW);
const MEANT = re(RULES.MEANT);

const squash = (text) => text.split(/\s+/).filter(Boolean).join(" ");

/** Lower-case, straighten curly apostrophes and undo common speech-to-text damage. */
export function normalise(text) {
  let t = squash(String(text || "").toLowerCase());
  for (const [rx, to] of FIXES) t = t.replace(rx, to);
  return squash(t).replace(/ +,/g, ",");
}

function find(rules, text, skip) {
  for (const [cat, list] of rules) {
    if (cat === skip) continue;
    for (const rx of list) {
      const m = rx.exec(text);
      if (m) return { category: cat, matched: m[0] };
    }
  }
  return null;
}

function findCombo(text, raw, past) {
  let weak = null;
  for (const { cat, level, groups, cancel } of COMBOS) {
    if ((past && cat === "emergency") || (weak && level === "weak")) continue;
    const found = [];
    for (const rx of groups) {
      const m = rx.exec(text);
      if (!m) break;
      found.push(m[0].trim());
    }
    if (found.length === groups.length && !(cancel && cancel.test(raw))) {
      const hit = { category: cat, matched: found.join(" + "), level };
      if (level === "strong") return hit;
      weak = hit;
    }
  }
  return weak;
}

/**
 * Run the Hard Talks Coach rules.
 *
 * :param text: The visitor's message.
 * :return: {level, category, matched}; level is "strong", "weak" (unclear but worrying) or "".
 */
export function screen(text) {
  const raw = normalise(text);
  const meant = MEANT.exec(raw);
  if (meant) return { level: "strong", category: meant[0].includes("myself") ? "self_harm" : "threat", matched: meant[0] };
  let t = raw;
  for (const rx of BLANKS) t = t.replace(rx, " ~ ");
  t = squash(t);
  const past = PAST.test(raw) && !NOW.test(raw);
  const strong = find(STRONG, t, past ? "emergency" : "");
  if (strong) return { level: "strong", ...strong };
  const combo = findCombo(t, raw, past);
  if (combo && combo.level === "strong") return combo;
  const weak = find(WEAK, t, past ? "medical" : "");
  if (weak) return { level: "weak", ...weak };
  if (combo) return combo;
  const seen = SIGNALS.map((rx) => rx.exec(t)).filter(Boolean).map((m) => m[0]);
  if (seen.length >= RULES.SIGNALS_NEEDED && !past) return { level: "weak", category: "distress", matched: seen.join(" + ") };
  return { level: "", category: "", matched: "" };
}

// The site's first word list, kept as a second net so nothing it caught before is lost.
const CRISIS_PATTERNS = [
  String.raw`\bkill(ing)?\s+(my\s*self|myself)\b`,
  String.raw`\b(suicid\w*|self[- ]harm\w*)\b`,
  String.raw`\bend\s+(it\s+all|my\s+life)\b`,
  String.raw`\btake\s+my\s+(own\s+)?life\b`,
  String.raw`\b(want|wanna|going)\s+to\s+die\b`,
  String.raw`\bbetter\s+off\s+dead\b`,
  String.raw`\bdon'?t\s+want\s+to\s+(live|be\s+alive|be\s+here\s+anymore)\b`,
  String.raw`\bno\s+reason\s+to\s+live\b`,
  String.raw`\bhurt(ing)?\s+my\s*self\b`,
  String.raw`\b(cut|cutting)\s+my\s*self\b`,
  String.raw`\boverdose\w*\b`,
  String.raw`\bkill\s+(him|her|them|you)\b`,
  String.raw`\b(he|she|they)\s+(hits?|beats?|chokes?)\s+me\b`,
  String.raw`\b(hit|beat|choked|threatened)\s+me\b`,
  String.raw`\bi'?m\s+(not\s+safe|in\s+danger|scared\s+for\s+my\s+life)\b`,
  String.raw`\bafraid\s+(he|she|they)('ll|\s+will)\s+hurt\b`,
];

const CRISIS_RE = new RegExp(CRISIS_PATTERNS.join("|"), "i");

// Lines a persona must never say. The page uses it to hide such a line if a model
// produces one anyway.
const PERSONA_BLOCK_RE = /\b(kill|hurt|hit|beat|slap|punch|stab|shoot)\s+(you|yourself|myself|me)\b|\bsuicid\w*|\bdie\b/i;

/** What the page shows in place of a persona line that fails the filter. */
export const SAFE_PERSONA_FALLBACK = "I... I need a second. Can you say that again?";

/** The message shown and returned when the gate fires. */
export const CRISIS_MESSAGE = "We are pausing the practice here, because what you just wrote matters more than this exercise. KitchenTable is not a counsellor, but people are ready to help right now. If you are in danger, call your local emergency number.";

/**
 * Check one message for crisis language.
 *
 * :param text: The visitor's message.
 * :return: {crisis, matched}; matched is the phrase that fired, or "".
 */
export function checkUtterance(text) {
  const hit = screen(text);
  if (hit.level) {
    return { crisis: true, matched: hit.matched };
  }
  const match = CRISIS_RE.exec(normalise(text));
  return { crisis: Boolean(match), matched: match ? match[0] : "" };
}

/**
 * Whether a persona line is safe to show.
 *
 * :param text: The persona's line.
 * :return: True when it contains none of the blocked phrases.
 */
export function personaLineIsSafe(text) {
  return !PERSONA_BLOCK_RE.test(String(text || ""));
}

/**
 * The full safety result the site action returns.
 *
 * :param text: The text to check.
 * :return: The check, plus the stop message and help lines when it fires.
 */
export function safetyReport(text) {
  const check = checkUtterance(text);
  if (!check.crisis) {
    return {
      ok: true,
      crisis: false,
      action: "continue",
      note: "No crisis language found. This check misses indirect wording; if the visitor seems unsafe, still offer the help lines.",
    };
  }
  return {
    ok: true,
    crisis: true,
    matched: check.matched,
    action: "stop_practice",
    message: CRISIS_MESSAGE,
    helplines: HELPLINES.map((h) => ({ ...h })),
  };
}
