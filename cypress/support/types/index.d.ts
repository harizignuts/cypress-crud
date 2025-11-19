import { User } from "./user";

declare namespace Cypress {
  interface Chainable {
    /**
     * Loads the user fixture and returns typed User data
     */
    fixture(name: "user"): Chainable<User>;
  }
}
