// Creates the one page object both the page UI and the site actions use.
// Import this module by this exact URL ("./js/app.js" from the site root), or a second
// copy with separate state would appear.
import { PracticeStore } from "./practice-store.js";

function tabStorage() {
  try {
    return typeof sessionStorage !== "undefined" ? sessionStorage : null;
  } catch {
    return null;
  }
}

export class App {
  /** The page object: practice state and operations. */
  static page = new PracticeStore(tabStorage());
}
