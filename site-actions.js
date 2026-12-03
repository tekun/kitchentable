// Registers KitchenTable's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
// Every action wraps a method of the one page object, App.page (js/practice-store.js),
// which the page's own buttons call too. No business rule lives in this file.
import { App } from "./js/app.js";
import { SCENARIO_IDS } from "./js/content.js";

const LEVEL_SCHEMA = {
  type: "integer",
  minimum: 1,
  maximum: 3,
  description: "1 gentle, 2 realistic, 3 tough. From the visitor; default 2.",
};

const SCENARIO_SCHEMA = {
  type: "string",
  enum: SCENARIO_IDS,
  description: "Scenario id from website_get_practice_state.",
};

/**
 * Describes the site's operations as actions the agents can call.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.scenarioAction());
    actions.register(SiteActions.openScenarioAction());
    actions.register(SiteActions.endPracticeAction());
    actions.register(SiteActions.scoreAction());
    actions.register(SiteActions.safetyAction());
    actions.register(SiteActions.saveNoteAction());
  }

  static readStateAction() {
    return {
      name: "get_practice_state",
      description: "Read the scenarios, levels, the current practice session (scenario, level, status, live Four Sentences checklist), whether practice is paused for safety, saved Repair Notes and what this site cannot do. Call it before choosing or describing a scenario, and again in each turn that needs it: the visitor also uses the page.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static scenarioAction() {
    return {
      name: "get_scenario",
      description: "Read one scenario's persona brief for a level: who the family member is, their background, the visitor's goal, the opening line and how hard to push. The persona calls it before each in-character reply.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["scenarioId", "level"],
        properties: { scenarioId: SCENARIO_SCHEMA, level: LEVEL_SCHEMA },
      },
      execute: (args) => App.page.getScenario(args.scenarioId, args.level),
    };
  }

  static openScenarioAction() {
    return {
      name: "open_scenario",
      description: "Call it only when the visitor asks to start or switch a practice. Opens the scenario on the page at the level, clears the previous practice lines and returns the persona's opening line. Refuses while practice is paused for safety.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["scenarioId", "level"],
        properties: { scenarioId: SCENARIO_SCHEMA, level: LEVEL_SCHEMA },
      },
      execute: (args) => App.page.openScenario(args.scenarioId, args.level),
    };
  }

  static endPracticeAction() {
    return {
      name: "end_practice",
      description: "Call it only when the visitor asks to stop, debrief or be coached, or when they and the persona agree a next step. Ends the role-play on the page; the practice lines stay for scoring.",
      effect: "write",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.endPractice(),
    };
  }

  static scoreAction() {
    return {
      name: "score_practice",
      description: "Score the visitor's own practice lines, which the page recorded, with the site's fixed checks: each of the Four Sentences done or not with the visitor's exact quote, words before the ask, the fifth sentence, heat, a 0-100 score, the top fix, a Repair Note draft when heat showed, and the framework cards. The coach calls it; never invent quotes or a score.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.scorePractice(),
    };
  }

  static safetyAction() {
    return {
      name: "check_safety",
      description: "Check a visitor message for crisis language (self-harm, suicide, violence, abuse, danger) with the site's fixed rules. Returns whether to stop, the stop message and help lines. The page already runs it before each message is sent.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["text"],
        properties: { text: { type: "string", maxLength: 2000, description: "The visitor's words to check." } },
      },
      execute: (args) => App.page.checkSafety(args.text),
    };
  }

  static saveNoteAction() {
    return {
      name: "save_repair_note",
      description: "Save a Repair Note to the notebook on this page, only after the visitor asks to keep it. Three lines in the visitor's voice: what I did (no 'if', no 'but'), what I meant (starts with 'I'), when we try again; under 60 words in total. The browser shows the visitor the note to confirm. Returns the note id or ok false with the card rule it broke.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["whatIDid", "whatIMeant", "whenWeTryAgain"],
        properties: {
          whatIDid: { type: "string", minLength: 1, maxLength: 300, description: "What I did, quoting the visitor." },
          whatIMeant: { type: "string", minLength: 1, maxLength: 300, description: "What I meant, starting with I." },
          whenWeTryAgain: { type: "string", minLength: 1, maxLength: 200, description: "A time and a smaller version of the talk." },
        },
      },
      execute: (args) => App.page.saveRepairNote(args),
    };
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
