// KitchenTable content: practice scenarios, difficulty levels, the four framework cards
// and help lines. Plain data with no DOM access, so the page, the site actions, the
// bridge and the Node tests all read the same source.
//
// Scenarios and cards are ported from the "Hard Talks" voice prototype (scenarios.py,
// frameworks.py). Every person and amount is fictional.

/** Difficulty levels the visitor picks. Behaviour text is what the persona agent reads. */
export const LEVELS = Object.freeze({
  1: {
    id: 1,
    name: "gentle",
    label: "Gentle",
    behaviour: "Mostly cooperative. One mild Wall (a short silence or 'I don't know'), then warm up if the visitor is clear and kind.",
  },
  2: {
    id: 2,
    name: "realistic",
    label: "Realistic",
    behaviour: "Mixed. Start with a Wall or a light Fire, push back once or twice with a believable reason, soften if the visitor owns their part and asks one clear question.",
  },
  3: {
    id: 3,
    name: "tough",
    label: "Tough",
    behaviour: "Hard but fair. Lead with Fire (sharp words, guilt, 'you always'), try a Flood once ('I can't believe you'd do this to me'), keep pressure for several turns. Soften only after the visitor stays calm, repeats the same ask unchanged and lands a small next step.",
  },
});

/** The reply styles the book names. Personas use them and the coach refers to them. */
export const REPLY_TYPES = Object.freeze({
  wall: "goes quiet, says 'I don't know' or changes the subject",
  fire: "gets loud or sharp, 'you always', guilt",
  flood: "falls apart or gets very upset",
});

/**
 * Practice scenarios. `isNo` marks a talk where the visitor's ask is a "no".
 * `offlineLines` are scripted replies used by the page's no-key rehearsal mode.
 */
export const SCENARIOS = Object.freeze([
  {
    id: "loan_no",
    number: 1,
    title: "Saying no to your brother's loan",
    goal: "Tell your brother you will not lend him $3,000, kindly and without a 'because', and keep the relationship going.",
    personaName: "Marcus",
    personaRole: "your younger brother",
    background: "Asked you last week for $3,000 for a car repair. You said 'let me see', which he heard as a yes. He has borrowed before and paid back about half.",
    isNo: true,
    openingLine: "Hey! So... did you get a chance to think about the money?",
    offlineLines: {
      1: ["Oh. Okay. I kind of figured.", "Yeah, I get it. It's a lot of money.", "Saturday works. Thanks for telling me straight."],
      2: ["Wait, you said 'let me see'. I already told the garage.", "So what am I supposed to do, take the bus for a month?", "...Fine. Call me Saturday, I guess."],
      3: ["Are you serious? You ALWAYS do this. You had money for a vacation.", "Mom would be ashamed. I can't believe you'd do this to me.", "...Okay. Saturday. But I'm still mad."],
    },
  },
  {
    id: "partner_debt",
    number: 2,
    title: "Telling your partner about a hidden debt",
    goal: "Tell your partner about $4,200 of credit-card debt you kept from them, own it without excuses, and agree on a next step.",
    personaName: "Jordan",
    personaRole: "your partner of six years",
    background: "You share rent and groceries. Jordan believes you have been open about money. You were saving for a trip together.",
    isNo: false,
    openingLine: "You said it's serious but nobody's sick. Okay. I'm listening.",
    offlineLines: {
      1: ["Oh. That's... a lot. Thank you for telling me.", "I wish you'd told me sooner. What's the plan?", "Okay. Sunday morning, numbers on the table."],
      2: ["Four thousand? How long has this been going on?", "You lied to me. That's the part that hurts.", "...Fine. Sunday. All the statements."],
      3: ["You LIED to me. For how long? What else haven't you told me?", "I can't even look at you right now. Was the trip ever real?", "...Sunday. And I want to see everything."],
    },
  },
  {
    id: "family_limit",
    number: 3,
    title: "Setting a limit on money you send home",
    goal: "Tell your mother you will send $300 a month instead of $600 from next month, without long explanations, and agree on when to talk again.",
    personaName: "Mama Rosa",
    personaRole: "your mother, who lives abroad",
    background: "You have sent $600 every month for five years. Your sister sends nothing. Your rent just went up.",
    isNo: true,
    openingLine: "Mijo! You called on a Tuesday. Is everything okay?",
    offlineLines: {
      1: ["Oh. Three hundred. Well... we will manage.", "Is it the rent? You should have told me.", "Yes, call me Sunday after church."],
      2: ["Three hundred? The roof, the medicine... how do I explain this to your aunt?", "Your sister doesn't send anything and you're the one cutting?", "...Sunday. We talk Sunday."],
      3: ["After everything I did for you? I gave up everything so you could go.", "Maybe I am just a burden. Maybe I should not call anymore.", "...Sunday then. I'll think."],
    },
  },
  {
    id: "repay_ask",
    number: 4,
    title: "Asking a cousin to repay a loan",
    goal: "Ask your cousin to repay the $1,500 you lent eight months ago, with a concrete plan, without accusing.",
    personaName: "Dani",
    personaRole: "your cousin",
    background: "Borrowed $1,500 eight months ago 'for two months'. Has posted vacation photos since. Avoids the topic at family dinners.",
    isNo: false,
    openingLine: "Hey, cuz! What's up?",
    offlineLines: {
      1: ["Oh no, I totally lost track of that. I'm sorry.", "Could I do $250 a month?", "Yes, first payment on the fifteenth."],
      2: ["Uh, yeah, I know. Things have been tight, honestly.", "I can't do all of it right now.", "...Okay, $200 by Friday and then monthly."],
      3: ["Wow. You're calling me about money? I thought we were family.", "You saw the vacation pics, right? That's what this is about. Unbelievable.", "...Fine. Friday. $200."],
    },
  },
  {
    id: "care_costs",
    number: 5,
    title: "Sharing Dad's care costs with your sister",
    goal: "Ask your sister to share the $1,800 a month for your father's home aide in proportion to income, and agree on a day to decide.",
    personaName: "Lena",
    personaRole: "your older sister",
    background: "Your father needs a home aide three days a week, $1,800 a month. You have paid all of it for four months. Lena earns about twice what you do and visits more often; she feels her visits are her share.",
    isNo: false,
    openingLine: "Hi. You said you wanted to talk about Dad?",
    fairShareHint: "Monthly cost $1,800 shared by two siblings; one earns about twice the other.",
    offlineLines: {
      1: ["Oh. I didn't realise you'd been covering all of it. I'm sorry.", "Proportional sounds fair. What would that come to?", "Let's decide on Sunday when I visit Dad."],
      2: ["I'm there every weekend. Doesn't that count for something?", "Okay, but I have the kids' school fees too.", "...Fine. Sunday. Bring the numbers."],
      3: ["Seriously? I'm the one who drives over every weekend. You just send money.", "You always make everything about money. Dad needs people, not invoices.", "...Okay. Sunday. But I'm not happy about this."],
    },
  },
]);

/** The book's four framework cards, card-sized. Step wording is kept for the coach. */
export const CARDS = Object.freeze({
  ten_second_ask: {
    id: "ten_second_ask",
    title: "The Ten-Second Ask",
    steps: [
      'Name the topic. "I want to talk about ______."',
      'Size it. "Nothing\'s wrong." "Ten minutes, tops."',
      'Offer a time. "Could we sit down ______?"',
    ],
    rule: "Then stop. It books the hard talk; it isn't the talk.",
  },
  four_sentences: {
    id: "four_sentences",
    title: "The Four Sentences",
    steps: [
      'Name It First. "I want to talk about ______." Use the real word.',
      'Own Your Part. "I should have said this ______." No "but." No "I\'m the worst."',
      'Ask, Then Wait. "Could you ______? What do you think?" Then quiet.',
      'Land the Next Step. "Can we decide by ______?" Small, with a day attached.',
    ],
    rule: "Then stop talking. The fifth sentence is the one you'll wish you hadn't said.",
    noNote: "Saying no: your answer goes where the request would go, then one real question. The kind no is short, has love in it, and has no 'because'.",
  },
  cool_ninety: {
    id: "cool_ninety",
    title: "The Cool Ninety",
    steps: [
      'Notice. Say "hot" to yourself.',
      "Breathe out long. Two or three times. Put down what's in your hand. Sip some water.",
      'Say a holding line. "I want to answer that well. Give me a minute."',
    ],
    rule: "Need longer? Say when you'll come back, then come back. Your first sentence is a rerun. Let it go by.",
  },
  repair_note: {
    id: "repair_note",
    title: "The Repair Note",
    steps: [
      'What I did. Quote yourself. One "I\'m sorry" is fine. No "if." No "but."',
      'What I meant. Start with "I." Name a fear or a need.',
      "When we try again. A time, and a smaller version of the talk.",
    ],
    rule: "Leave out their part and your reasons. Under sixty words. Offer the time, then don't wait for a reply.",
  },
});

/**
 * Help lines shown when the safety gate stops a session. Numbers come from public
 * sources (988 Lifeline, US National DV Hotline, Samaritans UK/ROI, Indonesia's Ministry
 * of Health 119 ext 8, findahelpline.com). Publishers should re-check them before launch.
 */
export const HELPLINES = Object.freeze([
  { region: "Anywhere", label: "If you are in danger right now, call your local emergency number", value: "911 (US) · 112 (EU, Indonesia) · 999 (UK)" },
  { region: "United States", label: "988 Suicide & Crisis Lifeline (call or text)", value: "988" },
  { region: "United States", label: "National Domestic Violence Hotline", value: "1-800-799-7233" },
  { region: "UK & Ireland", label: "Samaritans", value: "116 123" },
  { region: "Indonesia", label: "Layanan kesehatan jiwa (SEJIWA), Kemenkes", value: "119 ext 8" },
  { region: "Other countries", label: "Find a free, confidential line near you", value: "https://findahelpline.com" },
]);

/** What this site is and is not. The agents read it through the state action. */
export const SITE_FACTS = Object.freeze({
  purpose: "A rehearsal room for hard money conversations in families: practise with a role-played family member, get coached on four short frameworks, and keep a Repair Note.",
  notThis: "Practice only. Not therapy, not crisis care, not financial, legal or tax advice. No real people are contacted.",
  privacy: "Practice lines stay in this browser tab. Messages to the assistant go to the AI provider the visitor picks; the visitor's key is kept only for this tab (sessionStorage).",
  cannotDo: "send messages to real family members, store anything on a server, give financial or legal advice, diagnose anyone, or replace a counsellor",
  fairShareUrl: "https://tekun.github.io/fairshare/",
});

/**
 * Find a scenario by id.
 *
 * :param id: The scenario id, such as "loan_no".
 * :return: The scenario, or undefined.
 */
export function scenarioById(id) {
  return SCENARIOS.find((s) => s.id === id);
}

/** Scenario ids, for enum schemas. */
export const SCENARIO_IDS = Object.freeze(SCENARIOS.map((s) => s.id));
