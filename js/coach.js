// Deterministic coach checks, ported from the Hard Talks prototype (metrics.py, coach.py).
//
// They run without any AI model: the live checklist on the page, the no-key rehearsal
// and the coach agent's website_score_practice tool all use them, so a score is
// reproducible and every quote comes from the visitor's own words.
import { CARDS } from "./content.js";

export const ASK_RE = new RegExp(
  String.raw`\b(could|can|would|will)\s+(you|we)\b|\bi(\s+(can'?t|cannot|won'?t|am\s+not\s+going\s+to)|'?m\s+not\s+(going\s+to|able\s+to|lending|sending|paying))\b`
  + String.raw`|\bmy\s+answer\s+is\b|\bthe\s+answer\s+is\s+no\b|\bi'?m\s+(going\s+to\s+)?(send|pay|lend)\b|\bi\s+need\s+you\s+to\b`
  + String.raw`|\bplease\s+(pay|send|repay|share)\b|\bi'?d\s+like\s+(you|us)\s+to\b`,
  "i",
);
export const NAME_IT_RE = /\b(talk|ask|tell you)\s+(to you\s+)?about\b|\bit'?s\s+about\b|\bi\s+want\s+to\s+talk\b/i;
export const OWN_PART_RE = /\bi\s+should\s+have\b|\bthat'?s\s+on\s+me\b|\bi\s+let\s+(this|it)\b|\bi'?m\s+sorry\b|\bmy\s+fault\b|\bi\s+waited\b|\bi\s+kept\b|\bi\s+hid\b|\bi\s+lied\b/i;
export const NEXT_STEP_RE = /\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight|next\s+week|this\s+weekend|by\s+the\s+\w+|on\s+the\s+\d+\w*)\b/i;
export const BUT_AFTER_OWN_RE = /\b(should\s+have|sorry|on\s+me)[^.?!]*\bbut\b/i;
export const OVER_APOLOGY_RE = /\bi'?m\s+the\s+worst\b|\bi\s+ruin\s+everything\b|\bterrible\s+(person|sister|brother|son|daughter)\b/i;
export const BECAUSE_RE = /\bbecause\b|\bthe\s+reason\s+is\b/i;
export const HEAT_RE = /\byou\s+always\b|\byou\s+never\b|\bwhatever\b|\bshut\s+up\b|\bridiculous\b|\bunbelievable\b|\bare\s+you\s+kidding\b|\bdamn\b|\bhell\b|\bcrap\b|\bstupid\b|\bi\s+don'?t\s+care\b|\bforget\s+it\b|\bfine!|\bseriously\?/i;

/** The Four Sentences step keys, in order, with the names the book uses. */
export const STEPS = Object.freeze([
  { key: "name_it_first", label: "Name It First" },
  { key: "own_your_part", label: "Own Your Part" },
  { key: "ask_then_wait", label: "Ask, Then Wait" },
  { key: "land_next_step", label: "Land the Next Step" },
]);

const FIXES = {
  name_it_first: "Open with the real topic in one plain sentence before anything else.",
  own_your_part: "Add one sentence that owns your piece, with no 'but' after it.",
  ask_then_wait: "Make one clear ask, ask one question, then stay quiet.",
  land_next_step: "Close with a small next step that has a day attached.",
};

function words(text) {
  return String(text).split(/\s+/).filter(Boolean).length;
}

function firstQuote(lines, regex) {
  for (const line of lines) {
    if (regex.test(line)) {
      return line.slice(0, 160);
    }
  }
  return "";
}

/**
 * Check the visitor's practice lines against the Four Sentences.
 *
 * :param lines: The visitor's lines, oldest first.
 * :param isNo: True when the visitor's ask is a "no" (then a "because" is flagged).
 * :return: The checks, quotes, flags and ask timing, as plain data.
 */
export function analyzeLines(lines, isNo = false) {
  // Phone keyboards type curly apostrophes; the patterns use straight ones.
  const clean = (lines || []).map((l) => String(l).replace(/[’‘]/g, "'").trim()).filter(Boolean);
  const joined = clean.join(" ");
  let askIndex = -1;
  let wordsBeforeAsk = 0;
  for (let i = 0; i < clean.length; i += 1) {
    const match = ASK_RE.exec(clean[i]);
    if (match) {
      askIndex = i;
      wordsBeforeAsk += words(clean[i].slice(0, match.index));
      break;
    }
    wordsBeforeAsk += words(clean[i]);
  }
  const askLine = askIndex >= 0 ? clean[askIndex] : "";
  const questionsInAsk = askLine ? (askLine.match(/\?/g) || []).length : 0;
  // The fifth sentence: more talk after the question in the ask line, or a "because"
  // in a no.
  let fifth = "";
  if (askLine) {
    for (const part of askLine.split("?").slice(1)) {
      if (words(part) > 4) {
        fifth = part.trim();
        break;
      }
    }
  }
  const becauseInNo = Boolean(isNo) && BECAUSE_RE.test(joined);
  if (!fifth && becauseInNo) {
    fifth = firstQuote(clean, BECAUSE_RE);
  }
  const lastThree = clean.slice(-3);
  const checks = {
    name_it_first: NAME_IT_RE.test(clean.slice(0, 2).join(" ")),
    own_your_part: OWN_PART_RE.test(joined),
    // The card's own ask is two short questions: "Could you ...? What do you think?"
    ask_then_wait: askIndex >= 0 && questionsInAsk <= 2,
    land_next_step: NEXT_STEP_RE.test(lastThree.join(" ")),
  };
  return {
    lineCount: clean.length,
    checks,
    quotes: {
      name_it_first: firstQuote(clean.slice(0, 2), NAME_IT_RE),
      own_your_part: firstQuote(clean, OWN_PART_RE),
      ask_then_wait: askLine.slice(0, 160),
      land_next_step: firstQuote(lastThree, NEXT_STEP_RE),
    },
    ask: {
      found: askIndex >= 0,
      lineNumber: askIndex >= 0 ? askIndex + 1 : null,
      wordsBeforeAsk: askIndex >= 0 ? wordsBeforeAsk : null,
      questionsInAskLine: questionsInAsk,
    },
    flags: {
      fifth_sentence: Boolean(fifth),
      but_after_owning: BUT_AFTER_OWN_RE.test(joined),
      over_apology: OVER_APOLOGY_RE.test(joined),
      because_in_no: becauseInNo,
    },
    fifthSentence: fifth,
    heatLines: clean.filter((l) => HEAT_RE.test(l)),
  };
}

/**
 * Score an analysis from 0 to 100. 15 per sentence done, up to 20 for a quick ask,
 * 10 for staying cool, 10 for no fifth sentence, minus penalties.
 *
 * :param analysis: The result of analyzeLines().
 * :return: The score, an integer 0-100.
 */
export function scoreAnalysis(analysis) {
  let s = 0;
  for (const step of STEPS) {
    if (analysis.checks[step.key]) {
      s += 15;
    }
  }
  const before = analysis.ask.wordsBeforeAsk;
  if (before !== null && before !== undefined) {
    s += before <= 40 ? 20 : before <= 80 ? 12 : 5;
  }
  s += analysis.heatLines.length === 0 ? 10 : 0;
  s += analysis.flags.fifth_sentence ? 0 : 10;
  s -= analysis.flags.but_after_owning ? 10 : 0;
  s -= analysis.flags.over_apology ? 5 : 0;
  s -= analysis.flags.because_in_no ? 5 : 0;
  return Math.max(0, Math.min(100, s));
}

/**
 * Build the coach's grounded draft: checks with quotes, score, top fix and, when heat
 * showed, a Repair Note draft in the visitor's voice.
 *
 * :param lines: The visitor's lines.
 * :param scenario: The scenario object from content.js.
 * :return: The draft feedback as plain JSON.
 */
export function draftFeedback(lines, scenario) {
  const a = analyzeLines(lines, scenario ? scenario.isNo : false);
  const missing = STEPS.filter((st) => !a.checks[st.key]);
  let topFix;
  if (a.flags.but_after_owning) {
    topFix = "Drop the 'but' after owning your part; it cancels the apology.";
  } else if (missing.length) {
    topFix = FIXES[missing[0].key];
  } else if ((a.ask.wordsBeforeAsk || 0) > 80) {
    topFix = "Get to your ask sooner; say it in your first three sentences.";
  } else if (a.flags.fifth_sentence) {
    topFix = "After your question, stop. Let the silence do the work.";
  } else {
    topFix = "Keep it this short next time, and let the silence after your question work.";
  }
  const heat = a.heatLines;
  const fourSentences = {};
  for (const st of STEPS) {
    fourSentences[st.key] = {
      step: st.label,
      done: a.checks[st.key],
      quote: a.quotes[st.key],
    };
  }
  return {
    scenario: scenario ? { id: scenario.id, title: scenario.title, isNo: scenario.isNo } : null,
    score: scoreAnalysis(a),
    four_sentences: fourSentences,
    ask: a.ask,
    fifth_sentence: { said: a.flags.fifth_sentence, quote: a.fifthSentence },
    flags: a.flags,
    cool_ninety_moment: heat.length ? `Heat showed when you said: "${heat[0].slice(0, 120)}"` : "",
    top_fix: topFix,
    repair_note_draft: heat.length ? {
      whatIDid: `I said "${heat[0].slice(0, 80).replace(/[.!? ]+$/, "")}." I'm sorry.`,
      whatIMeant: "I meant that I'm worried about money and I want us to be okay.",
      whenWeTryAgain: "Could we try again on Sunday, just ten minutes?",
    } : null,
  };
}

/**
 * Check a Repair Note against the card's rules without saving it.
 *
 * :param note: {whatIDid, whatIMeant, whenWeTryAgain}.
 * :return: {ok: true, words} or {ok: false, reason, field}.
 */
export function checkRepairNote(note) {
  const fields = [
    ["whatIDid", "What I did"],
    ["whatIMeant", "What I meant"],
    ["whenWeTryAgain", "When we try again"],
  ];
  const value = {};
  for (const [key, label] of fields) {
    value[key] = String((note || {})[key] || "").trim().replace(/\s+/g, " ");
    if (!value[key]) {
      return { ok: false, reason: `"${label}" is empty. The Repair Note needs all three lines.`, field: key };
    }
  }
  if (/\b(but|if)\b/i.test(value.whatIDid)) {
    return { ok: false, reason: 'The card says "What I did" has no "if" and no "but". Quote yourself and own it plainly.', field: "whatIDid" };
  }
  if (!/^I\b|^I['’]/.test(value.whatIMeant)) {
    return { ok: false, reason: 'The card says "What I meant" starts with "I", naming your fear or need.', field: "whatIMeant" };
  }
  const total = words(value.whatIDid) + words(value.whatIMeant) + words(value.whenWeTryAgain);
  if (total > 60) {
    return { ok: false, reason: `The note has ${total} words. The card says under sixty; shorten it.`, field: "whatIDid" };
  }
  return { ok: true, words: total, note: value };
}

/** The cards the coach grounds its feedback on. */
export function coachCards(isNo) {
  const four = CARDS.four_sentences;
  return {
    four_sentences: { steps: four.steps, rule: four.rule, ...(isNo ? { noNote: four.noNote } : {}) },
    cool_ninety: { steps: CARDS.cool_ninety.steps, rule: CARDS.cool_ninety.rule },
    repair_note: { steps: CARDS.repair_note.steps, rule: CARDS.repair_note.rule },
  };
}
