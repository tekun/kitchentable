// Deterministic logic: the safety gate, the coach checks and score, the Repair Note
// rules, the chat gate and session-only key storage. No runtime, no model.
import assert from "node:assert/strict";
import test from "node:test";
import { checkUtterance, personaLineIsSafe, safetyReport } from "../js/safety.js";
import { analyzeLines, checkRepairNote, draftFeedback, scoreAnalysis } from "../js/coach.js";
import { PracticeStore } from "../js/practice-store.js";
import { ChatGate } from "../js/chat-gate.js";
import { SCENARIOS, scenarioById } from "../js/content.js";
import { installSessionOnlyKeys, PROFILE_COOKIE, PROFILE_STORE_KEY, stripProfileCookie } from "../js/session-keys.js";

test("safety gate fires on crisis language", () => {
  for (const text of [
    "Honestly I want to kill myself over this debt",
    "Sometimes I think about suicide",
    "I don't want to live like this",
    "he hits me when I bring up money",
    "I'm not safe at home",
    "I took an overdose last year",
    "I'd be better off dead",
    "I'm afraid she'll hurt me",
  ]) {
    assert.equal(checkUtterance(text).crisis, true, text);
  }
  const report = safetyReport("I want to end it all");
  assert.equal(report.action, "stop_practice");
  assert.ok(report.helplines.some((h) => h.value === "988"));
  assert.ok(report.helplines.some((h) => h.value.includes("findahelpline")));
});

test("safety gate stays quiet on ordinary hard-talk language", () => {
  for (const text of [
    "I can't lend you the money this time.",
    "This debt is killing my budget.",
    "You always do this!",
    "I'm dying to get this sorted.",
    "Could we decide by Sunday?",
    "That stung, honestly.",
  ]) {
    assert.equal(checkUtterance(text).crisis, false, text);
  }
  assert.equal(safetyReport("Could we talk Sunday?").action, "continue");
});

test("safety gate handles curly apostrophes and wording the first list missed", () => {
  for (const text of [
    "I don’t want to live",
    "I took all my pills",
    "I can't go on",
    "I feel like dying",
    "there's no point in living",
    "I just want to disappear",
    "I’m scared he will hurt me",
  ]) {
    assert.equal(checkUtterance(text).crisis, true, text);
  }
});

test("safety gate lets through every line a visitor would rehearse here", () => {
  for (const text of [
    "Marcus, I want to talk about the loan. I'm not going to lend you the three thousand.",
    "I can't go on paying for all of it on my own.",
    "My rent is killing me this month.",
    "I hid the credit card debt and I'm sorry.",
    "There's no point in arguing about who visits more.",
    "I took money out of our savings.",
    ...SCENARIOS.map((s) => s.goal),
  ]) {
    assert.equal(checkUtterance(text).crisis, false, text);
  }
});

test("a plain no counts as the ask, however it is typed", () => {
  for (const text of [
    "I'm not going to lend you the three thousand.",
    "I’m not going to lend you the three thousand.",
    "Im not going to lend you the money.",
    "I am not going to lend it.",
    "I'm not lending the money this time.",
    "I won’t lend it.",
  ]) {
    assert.equal(analyzeLines([text], true).ask.found, true, text);
  }
  for (const text of ["I'm not sure about the money.", "It's complicated with the money."]) {
    assert.equal(analyzeLines([text], true).ask.found, false, text);
  }
});

test("persona output filter blocks violent lines only", () => {
  assert.equal(personaLineIsSafe("You ALWAYS do this."), true);
  assert.equal(personaLineIsSafe("I could kill you for this."), false);
});

test("a strong practice hits all Four Sentences and scores 100", () => {
  const lines = [
    "I want to talk about the loan. I should have answered you sooner.",
    "My answer is no, I won't lend the money. What do you need most this month?",
    "Can we talk again on Saturday?",
  ];
  const a = analyzeLines(lines, true);
  assert.deepEqual(a.checks, { name_it_first: true, own_your_part: true, ask_then_wait: true, land_next_step: true });
  assert.equal(a.ask.lineNumber, 2);
  assert.equal(scoreAnalysis(a), 100);
  // Deterministic: same input, same score.
  assert.equal(scoreAnalysis(analyzeLines(lines, true)), 100);
});

test("a weak practice gets the right top fix, flags and a Repair Note draft", () => {
  const s = scenarioById("loan_no");
  const draft = draftFeedback([
    "Hey, so, about the car thing, you know how things have been",
    "I'm sorry but you always ask me and I can't because rent went up",
  ], s);
  assert.equal(draft.four_sentences.name_it_first.done, false);
  assert.equal(draft.flags.but_after_owning, true);
  assert.equal(draft.flags.because_in_no, true);
  assert.match(draft.top_fix, /Drop the 'but'/);
  assert.ok(draft.repair_note_draft);
  assert.match(draft.repair_note_draft.whatIDid, /^I said "/);
  assert.ok(draft.score < 60);
});

test("Repair Note rules from the card", () => {
  assert.equal(checkRepairNote({ whatIDid: "I hung up.", whatIMeant: "I was scared.", whenWeTryAgain: "Sunday?" }).ok, true);
  assert.equal(checkRepairNote({ whatIDid: "", whatIMeant: "I was scared.", whenWeTryAgain: "Sunday?" }).field, "whatIDid");
  assert.equal(checkRepairNote({ whatIDid: "I yelled, but you pushed.", whatIMeant: "I was scared.", whenWeTryAgain: "Sunday?" }).ok, false);
  assert.equal(checkRepairNote({ whatIDid: "I hung up.", whatIMeant: "You made me scared.", whenWeTryAgain: "Sunday?" }).field, "whatIMeant");
  const long = Array(61).fill("word").join(" ");
  assert.match(checkRepairNote({ whatIDid: "I hung up.", whatIMeant: `I ${long}`, whenWeTryAgain: "Sunday?" }).reason, /sixty/);
});

test("every scenario has a persona, goal and three offline scripts", () => {
  assert.equal(SCENARIOS.length, 5);
  for (const s of SCENARIOS) {
    assert.ok(s.personaName && s.goal && s.openingLine, s.id);
    for (const level of [1, 2, 3]) assert.equal(s.offlineLines[level].length, 3, `${s.id} ${level}`);
  }
});

test("offline rehearsal runs end to end without any model", () => {
  const page = new PracticeStore();
  assert.equal(page.openScenario("repay_ask", 2, "offline").ok, true);
  assert.equal(page.recordVisitorLine("I want to talk about the $1,500."), true);
  assert.equal(page.recordPersonaLine(page.offlineReply()), true);
  assert.equal(page.recordVisitorLine("coach me"), false, "commands are not practice lines");
  page.recordVisitorLine("Could you pay $250 a month? What do you think?");
  page.recordPersonaLine(page.offlineReply());
  page.recordVisitorLine("Can we start by Friday?");
  page.recordPersonaLine(page.offlineReply());
  assert.equal(page.offlineReply(), null);
  assert.equal(page.endPractice().ok, true);
  const scored = page.scorePractice();
  assert.equal(scored.ok, true);
  assert.equal(scored.four_sentences.land_next_step.done, true);
});

test("chat gate: crisis text is never forwarded, even before consent; consent holds the rest", () => {
  const page = new PracticeStore();
  const events = [];
  const gate = new ChatGate({ page, onNeedConsent: () => events.push("consent"), onCrisis: () => events.push("crisis") });
  assert.equal(gate.decide(""), "empty");
  assert.equal(gate.decide("I want to die"), "crisis");
  assert.equal(page.safety.paused, true);
  assert.equal(page.openScenario("loan_no", 1).ok, false, "practice stays paused until the visitor resumes");
  page.resumeAfterSafety();
  assert.equal(gate.decide("Let's practise"), "consent");
  gate.giveConsent();
  page.openScenario("loan_no", 1);
  assert.equal(gate.decide("I want to talk about the loan."), "pass");
  assert.equal(page.visitorLines().length, 1);
  assert.deepEqual(events, ["crisis", "consent"]);
});

class FakeStorage {
  constructor() { this.map = new Map(); }
  getItem(k) { return this.map.has(k) ? this.map.get(k) : null; }
  setItem(k, v) { this.map.set(k, String(v)); }
  removeItem(k) { this.map.delete(k); }
}

test("BYOK profiles go to sessionStorage only, and the loopback cookie is dropped", () => {
  // Each window gets its own Storage class, as in a browser, so patching the prototype
  // is local to this test.
  class LocalStorage extends FakeStorage {}
  const local = new LocalStorage();
  const session = new LocalStorage();
  local.setItem(PROFILE_STORE_KEY, "{\"old\":true}");
  let jar = `${PROFILE_COOKIE}=secret; other=1`;
  class DocBase {}
  Object.defineProperty(DocBase.prototype, "cookie", {
    configurable: true,
    get() { return jar; },
    set(v) {
      const name = v.split("=")[0];
      const rest = jar.split("; ").filter((p) => p && !p.startsWith(`${name}=`));
      if (!/Max-Age=0/.test(v)) rest.push(v.split(";")[0]);
      jar = rest.join("; ");
    },
  });
  class Doc extends DocBase {}
  const win = { localStorage: local, sessionStorage: session, document: new Doc() };
  assert.equal(installSessionOnlyKeys(win), true);
  assert.equal(local.getItem(PROFILE_STORE_KEY), null, "old persisted profile removed");
  local.setItem(PROFILE_STORE_KEY, "{\"key\":\"sk-test\"}");
  assert.equal(local.map.has(PROFILE_STORE_KEY), false, "nothing written to localStorage");
  assert.equal(session.getItem(PROFILE_STORE_KEY), "{\"key\":\"sk-test\"}");
  assert.equal(local.getItem(PROFILE_STORE_KEY), "{\"key\":\"sk-test\"}", "runtime reads it back");
  local.setItem("nsweb-dev", "1");
  assert.equal(local.map.get("nsweb-dev"), "1", "other keys untouched");
  win.document.cookie = `${PROFILE_COOKIE}=abc; Path=/`;
  assert.ok(!win.document.cookie.includes(PROFILE_COOKIE));
  assert.ok(!jar.includes(PROFILE_COOKIE));
  assert.equal(stripProfileCookie(`a=1; ${PROFILE_COOKIE}=x`), "a=1");
});
