// Deterministic crisis gate, ported from the Hard Talks prototype (safety.py).
//
// The page runs it on every chat message BEFORE the message reaches any agent or AI
// provider, and the safety_guard agent can call it through website_check_safety. It is
// a regular expression list, so no prompt can talk it out of firing. Kept broad on
// purpose: a false positive pauses a practice session; a false negative is worse.
//
// This is a practice tool, not therapy, crisis care or financial advice.
import { HELPLINES } from "./content.js";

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
  const match = CRISIS_RE.exec(String(text || ""));
  return {
    crisis: Boolean(match),
    matched: match ? match[0] : "",
  };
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
      note: "No crisis language found. This check looks for clear phrases only; if the visitor seems unsafe, still offer the help lines.",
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
