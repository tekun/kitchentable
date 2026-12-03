// The gate in front of the assistant's chat box.
//
// Every message the visitor sends to the agents passes here first, in the capture
// phase, before the runtime sees it:
//   1. no consent yet  -> the message is held and the consent pop-up opens;
//   2. crisis language -> the message is dropped (it never reaches any agent or AI
//      provider), practice pauses and the help lines open;
//   3. otherwise       -> it goes on, and a practice line is recorded for the coach.

export const CONSENT_KEY = "kitchentable-consent-v1";

export class ChatGate {
  /**
   * :param options.page: The PracticeStore (App.page).
   * :param options.storage: Storage-like object holding the consent flag (sessionStorage).
   * :param options.onNeedConsent: Called with the held text when consent is missing.
   * :param options.onCrisis: Called with the gate result when crisis language fires.
   */
  constructor({ page, storage = null, onNeedConsent = () => {}, onCrisis = () => {} }) {
    this.page = page;
    this.storage = storage;
    this.onNeedConsent = onNeedConsent;
    this.onCrisis = onCrisis;
    this.memoryConsent = false;
  }

  hasConsent() {
    if (this.memoryConsent) {
      return true;
    }
    try {
      return Boolean(this.storage && this.storage.getItem(CONSENT_KEY) === "yes");
    } catch {
      return false;
    }
  }

  giveConsent() {
    this.memoryConsent = true;
    try { if (this.storage) this.storage.setItem(CONSENT_KEY, "yes"); } catch {}
  }

  withdrawConsent() {
    this.memoryConsent = false;
    try { if (this.storage) this.storage.removeItem(CONSENT_KEY); } catch {}
  }

  /**
   * Decide what happens to one message. Records the practice line when it passes.
   *
   * :param text: The message.
   * :return: "empty", "consent", "crisis" or "pass".
   */
  decide(text) {
    const t = String(text || "").trim();
    if (!t) {
      return "empty";
    }
    // Safety first: crisis language is never forwarded, consent or not.
    const check = this.page.gate(t);
    if (check.crisis) {
      this.onCrisis(check, t);
      return "crisis";
    }
    if (!this.hasConsent()) {
      this.onNeedConsent(t);
      return "consent";
    }
    this.page.recordVisitorLine(t);
    return "pass";
  }

  /**
   * Install the capture-phase listeners on the document.
   *
   * :param doc: The document.
   */
  install(doc) {
    const stop = (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    const handle = (event) => {
      const input = doc.querySelector("#ns-input");
      if (!input) {
        return;
      }
      const verdict = this.decide(input.value);
      if (verdict === "crisis") {
        input.value = "";
        stop(event);
      } else if (verdict === "consent") {
        stop(event);
      }
    };
    doc.addEventListener("click", (event) => {
      if (event.target && event.target.closest && event.target.closest("#ns-send")) {
        handle(event);
      }
    }, true);
    doc.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229
        && event.target && event.target.id === "ns-input") {
        handle(event);
      }
    }, true);
  }
}
