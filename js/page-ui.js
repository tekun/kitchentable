// KitchenTable page UI: renders the practice room from App.page and wires the page's
// own buttons and forms to the same operations the agents call. Also installs the chat
// gate (consent + crisis check), voice input and read-aloud. The page works without the
// assistant: offline rehearsal and the coach's scorecard need no AI key.
import { App } from "./app.js";
import { CARDS, LEVELS, SCENARIOS, scenarioById } from "./content.js";
import { STEPS } from "./coach.js";
import { CRISIS_MESSAGE } from "./safety.js";
import { ChatGate } from "./chat-gate.js";

const page = App.page;
const $ = (sel) => document.querySelector(sel);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (value !== false && value !== null && value !== undefined) node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children) {
    if (child !== null && child !== undefined) node.append(child);
  }
  return node;
}

function selectedLevel() {
  const checked = document.querySelector('#level-picker input[name="level"]:checked');
  return checked ? Number(checked.value) : 2;
}

function sessionStore() {
  try { return sessionStorage; } catch { return null; }
}

// ---- speech -----------------------------------------------------------------

const Recognition = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;

function speak(text) {
  if (!$("#read-aloud")?.checked || !("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(String(text).replace(/[*_#`>]/g, "").slice(0, 600));
  utter.rate = 1;
  window.speechSynthesis.speak(utter);
}

function wireMic(button) {
  if (!Recognition) {
    button.disabled = true;
    button.title = "Voice input needs a browser with the Web Speech API, such as Chrome or Edge.";
    return;
  }
  let rec = null;
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.micTarget);
    if (!target) {
      button.title = "Open the assistant first.";
      return;
    }
    if (rec) {
      rec.stop();
      return;
    }
    rec = new Recognition();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    const before = target.value ? `${target.value.trim()} ` : "";
    rec.onresult = (event) => {
      let text = "";
      for (const result of event.results) text += result[0].transcript;
      target.value = before + text.trim();
    };
    rec.onend = () => {
      button.classList.remove("listening");
      rec = null;
      target.focus();
    };
    rec.onerror = () => button.classList.remove("listening");
    button.classList.add("listening");
    rec.start();
  });
}

// ---- static sections ------------------------------------------------------------

function renderScenarios() {
  const list = $("#scenario-list");
  list.replaceChildren();
  for (const s of SCENARIOS) {
    const active = page.scenarioId === s.id;
    list.append(el("article", { class: `scenario${active ? " active" : ""}`, role: "listitem", "aria-current": active ? "true" : false },
      el("h3", {}, `${s.number}. ${s.title}`, s.isNo ? el("span", { class: "tag", text: "a kind no" }) : null),
      el("p", { class: "who", text: `With ${s.personaName}, ${s.personaRole}` }),
      el("p", { class: "goal-text", text: s.goal }),
      el("div", { class: "row" },
        el("button", { type: "button", class: "btn primary small-btn", onclick: () => start(s.id, "assistant") }, "Practise with the assistant"),
        el("button", { type: "button", class: "btn ghost small-btn", onclick: () => start(s.id, "offline") }, "Rehearse offline"),
      ),
    ));
  }
}

function renderCards() {
  const box = $("#cards");
  box.replaceChildren();
  for (const card of Object.values(CARDS)) {
    box.append(el("article", { class: "card" },
      el("h3", { text: card.title }),
      el("ol", {}, ...card.steps.map((step) => el("li", { text: step }))),
      el("p", { class: "rule", text: card.rule }),
    ));
  }
}

// ---- session ----------------------------------------------------------------------

function start(scenarioId, mode) {
  const result = page.openScenario(scenarioId, selectedLevel(), mode);
  $("#session-error").textContent = result.ok ? "" : result.reason;
  if (!result.ok) {
    openSafety(false);
    return;
  }
  $("#scorecard").hidden = true;
  if (mode === "assistant") {
    const s = scenarioById(scenarioId);
    const input = $("#ns-input");
    if (input) {
      input.value = `I opened "${s.title}" on ${LEVELS[selectedLevel()].label}. Please start the role-play.`;
    }
    $("#assistant").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#ns-input")?.focus(), 400);
  } else {
    setTimeout(() => $("#offline-input")?.focus(), 50);
    speak(page.lines[0]?.text);
  }
}

function renderSession() {
  const s = page.scenario();
  $("#session-empty").hidden = Boolean(s);
  $("#session-body").hidden = !s;
  renderScenarios();
  if (!s) return;
  $("#session-scenario").textContent = s.title;
  $("#session-level").textContent = LEVELS[page.level].label;
  const statusText = { roleplay: "in progress", debrief: "finished", idle: "paused" }[page.status] || page.status;
  $("#session-mode").textContent = `${page.mode === "offline" ? "offline rehearsal" : "with the assistant"}, ${statusText}`;
  $("#session-goal").textContent = s.goal;
  $("#session-persona").textContent = `${s.personaName}: “${s.openingLine}”`;

  const live = page.liveChecklist();
  const ul = $("#checklist");
  ul.replaceChildren(...STEPS.map((st) => el("li", { class: live.checks[st.key] ? "done" : "", text: st.label })));
  $("#live-score").textContent = live.score === null ? "–" : `${live.score}`;
  $("#heat-note").hidden = !live.heat;

  $("#offline-box").hidden = page.mode !== "offline";
  $("#assistant-hint").hidden = page.mode !== "assistant";
  const transcript = $("#transcript");
  transcript.replaceChildren(...page.lines.map((line) => el("div", {
    class: `bubble ${line.who}`,
    text: line.who === "persona" ? `${s.personaName}: ${line.text}` : line.text,
  })));
  if (page.status !== "roleplay" && page.mode === "offline") {
    transcript.append(el("div", { class: "bubble system", text: page.safety.paused ? "Practice paused." : "Rehearsal finished." }));
  }
  transcript.scrollTop = transcript.scrollHeight;
  $("#offline-input").disabled = page.status !== "roleplay";
}

function sayOffline(event) {
  event.preventDefault();
  const input = $("#offline-input");
  const text = input.value.trim();
  if (!text) return;
  const check = page.gate(text);
  input.value = "";
  if (check.crisis) {
    openSafety(true);
    return;
  }
  if (!page.recordVisitorLine(text)) {
    $("#session-error").textContent = "That reads like a command, not a practice line. Use the buttons below to end or restart.";
    return;
  }
  $("#session-error").textContent = "";
  const reply = page.offlineReply();
  setTimeout(() => {
    if (reply) {
      page.recordPersonaLine(reply);
      speak(reply);
    } else {
      $("#session-error").textContent = "The scripted replies are used up. Press “End & get coached”.";
    }
  }, 450);
}

function scoreNow() {
  if (page.status === "roleplay") {
    page.endPractice();
  }
  const result = page.scorePractice();
  $("#session-error").textContent = result.ok ? "" : result.reason;
  if (result.ok) {
    page.showFeedback(result);
    $("#scorecard").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderScorecard() {
  const fb = page.lastFeedback;
  $("#scorecard").hidden = !fb;
  if (!fb) return;
  $("#score-value").textContent = fb.score;
  $("#score-ring").style.setProperty("--p", fb.score);
  $("#step-results").replaceChildren(...STEPS.map((st) => {
    const r = fb.four_sentences[st.key];
    return el("li", { class: r.done ? "done" : "" },
      el("strong", { text: `${r.done ? "✓" : "✗"} ${st.label}` }),
      r.quote ? el("span", {}, " — ", el("q", { text: r.quote })) : el("span", { class: "small", text: r.done ? "" : " — not heard yet" }),
    );
  }));
  $("#top-fix").textContent = fb.top_fix;
  const fifth = $("#fifth-note");
  fifth.hidden = !fb.fifth_sentence.said;
  fifth.textContent = fb.fifth_sentence.said ? `The fifth sentence: after your ask you kept going — “${fb.fifth_sentence.quote}”.` : "";
  $("#ask-note").textContent = fb.ask.found
    ? `Your ask came in line ${fb.ask.lineNumber}, after ${fb.ask.wordsBeforeAsk} words.`
    : "No clear ask yet. Try: “Could you …? What do you think?” and then wait.";
  const draft = fb.repair_note_draft;
  if (draft && !$("#rn-did").value && !$("#rn-meant").value && !$("#rn-when").value) {
    $("#rn-did").value = draft.whatIDid;
    $("#rn-meant").value = draft.whatIMeant;
    $("#rn-when").value = draft.whenWeTryAgain;
  }
  countWords();
}

function countWords() {
  const n = ["#rn-did", "#rn-meant", "#rn-when"]
    .map((id) => $(id).value.trim().split(/\s+/).filter(Boolean).length)
    .reduce((a, b) => a + b, 0);
  $("#rn-count").textContent = `${n} word${n === 1 ? "" : "s"}${n > 60 ? " — over sixty" : ""}`;
}

function saveNote(event) {
  event.preventDefault();
  const result = page.saveRepairNote({
    whatIDid: $("#rn-did").value,
    whatIMeant: $("#rn-meant").value,
    whenWeTryAgain: $("#rn-when").value,
  });
  $("#rn-error").textContent = result.ok ? "" : result.reason;
  if (result.ok) {
    for (const id of ["#rn-did", "#rn-meant", "#rn-when"]) $(id).value = "";
    countWords();
    $("#notebook").scrollIntoView({ behavior: "smooth" });
  }
}

function renderNotes() {
  const box = $("#notes");
  if (!page.notes.length) {
    box.replaceChildren(el("p", { class: "small", text: "No notes yet. After a heated practice, the coach drafts one for you." }));
    return;
  }
  box.replaceChildren(...page.notes.map((note) => {
    const text = `${note.whatIDid} ${note.whatIMeant} ${note.whenWeTryAgain}`;
    const scenario = note.scenarioId ? scenarioById(note.scenarioId) : null;
    return el("article", { class: "note" },
      el("p", { text: note.whatIDid }),
      el("p", { text: note.whatIMeant }),
      el("p", { text: note.whenWeTryAgain }),
      el("p", { class: "meta", text: `${note.words} words · ${scenario ? scenario.title : "free practice"} · ${new Date(note.savedAt).toLocaleString()}` }),
      el("div", { class: "row" },
        el("button", { type: "button", class: "btn ghost small-btn", onclick: (e) => copyText(text, e.currentTarget) }, "Copy"),
        el("button", { type: "button", class: "btn ghost small-btn", onclick: () => page.deleteRepairNote(note.id) }, "Delete"),
      ),
    );
  }));
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select and copy";
  }
}

// ---- consent and safety dialogs ---------------------------------------------------

let heldText = "";
const gate = new ChatGate({
  page,
  storage: sessionStore(),
  onNeedConsent: (text) => {
    heldText = text;
    openConsent();
  },
  onCrisis: () => openSafety(true),
});

function openConsent() {
  const dialog = $("#consent-gate");
  if (!dialog.open) dialog.showModal();
}

function openSafety(stopped) {
  $("#safety-title").textContent = stopped ? "Let's pause here" : "Help lines";
  $("#safety-message").textContent = stopped ? CRISIS_MESSAGE : "If a money conversation turns into a safety problem, these lines can help. KitchenTable is practice, not a crisis service.";
  $("#safety-resume").hidden = !page.safety.paused;
  $("#safety-stop").querySelector("p.small").hidden = !stopped;
  $("#helplines").replaceChildren(...page.helplines().map((h) => el("li", {},
    el("span", { class: "small", text: `${h.region} · ${h.label}` }), el("br"),
    h.value.startsWith("https://")
      ? el("a", { class: "num", href: h.value, target: "_blank", rel: "noopener", text: h.value.replace("https://", "") })
      : el("span", { class: "num", text: h.value }),
  )));
  const dialog = $("#safety-stop");
  if (!dialog.open) dialog.showModal();
}

function wireDialogs() {
  $("#consent-yes").addEventListener("click", () => {
    gate.giveConsent();
    $("#consent-gate").close();
    const input = $("#ns-input");
    if (heldText && input) {
      input.value = heldText;
      heldText = "";
      $("#ns-send")?.click();
    }
  });
  $("#consent-no").addEventListener("click", () => {
    gate.withdrawConsent();
    $("#consent-gate").close();
  });
  $("#consent-review").addEventListener("click", openConsent);
  $("#safety-close").addEventListener("click", () => $("#safety-stop").close());
  $("#safety-resume").addEventListener("click", () => {
    page.resumeAfterSafety();
    $("#safety-stop").close();
  });
  $("#show-help").addEventListener("click", () => openSafety(false));
}

// ---- assistant chat observation ---------------------------------------------------

function watchChat() {
  let lastSpoken = null;
  const check = () => {
    const bar = document.querySelector("#agent-app .ns-inputbar");
    if (!bar || bar.dataset.turnActive === "true") return;
    const bots = document.querySelectorAll("#ns-msgs .ns-msg.bot:not(.ns-turn-status):not(.ns-consent)");
    const last = bots[bots.length - 1];
    if (!last || last === lastSpoken) return;
    lastSpoken = last;
    const text = last.textContent.trim();
    const s = page.scenario();
    // A persona reply shown as "Name: line" during a role-play is kept for the transcript.
    if (s && page.status === "roleplay" && page.mode === "assistant" && text.startsWith(`${s.personaName}:`)) {
      page.recordPersonaLine(text.slice(s.personaName.length + 1).trim());
    }
    speak(text);
  };
  const observer = new MutationObserver(check);
  observer.observe(document.querySelector("#agent-app"), { subtree: true, attributes: true, attributeFilter: ["data-turn-active"], childList: true });
}

// ---- boot ---------------------------------------------------------------------------

function render() {
  renderSession();
  renderScorecard();
  renderNotes();
}

function init() {
  renderCards();
  render();
  page.subscribe(render);
  $("#offline-form").addEventListener("submit", sayOffline);
  $("#score-btn").addEventListener("click", scoreNow);
  $("#restart-btn").addEventListener("click", () => page.scenarioId && start(page.scenarioId, page.mode));
  $("#repair-form").addEventListener("submit", saveNote);
  for (const id of ["#rn-did", "#rn-meant", "#rn-when"]) $(id).addEventListener("input", countWords);
  document.querySelectorAll(".mic").forEach(wireMic);
  wireDialogs();
  gate.install(document);
  watchChat();
}

init();
