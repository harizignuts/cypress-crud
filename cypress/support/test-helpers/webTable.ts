import { selectors } from "../selectors";
import { User } from "../types/user";
import {
  fillAndSubmitWebTableEditForm,
  fillAndSubmitWebTableRegistrationForm,
} from "./forms";

// Assert cell values inside a single matched row
export const assertUserRow = (user: User) => {
  const expected = [
    user.firstName,
    user.lastName,
    String(user.age),
    user.email,
    String(user.salary),
    user.department,
  ];

  cy.get(selectors.webTables.tableRow)
    .filter(":visible") // only real rows
    .first() // we filtered by email so only 1 row remains
    .find(selectors.webTables.tableCell)
    .not(":last-child") // ignore action column
    .each((cell, index) => {
      cy.wrap(cell).invoke("text").should("equal", expected[index]);
    });
};

// Search + assert + reset
// Verifies table row using search → match → reset search
export const verifyTableRow = (user: User) => {
  // 1. Filter table by email
  cy.get(selectors.webTables.searchBox).clear().type(user.email);

  // 2. Assert only the row with matching email
  cy.get(selectors.webTables.tableGroup)
    .filter((_, row) => row.innerText.includes(user.email))
    .should("have.length", 1)
    .within(() => {
      assertUserRow(user);
    });

  // 3. Reset search
  cy.get(selectors.webTables.searchBox).clear();
};

export const visitWebTablesPage = () => {
  // Assert home page loaded
  cy.location("pathname").should("eq", "/");
  cy.get(selectors.home.logo).should("be.visible");

  cy.log("step 2: Click on the Elements Card");
  cy.get(selectors.home.cardBody)
    .contains("Elements")
    .closest(selectors.home.card)
    .should("be.visible")
    .click();

  cy.log("step 3: Select and Navigate to Web Tables");
  cy.get(selectors.elements.elementText)
    .contains("Web Tables")
    .closest(selectors.elements.element)
    .should("be.visible")
    .click();
  cy.location("pathname").should("eq", "/webtables");
};

export const addUserToTable = (user: User) => {
  cy.location("pathname").should("eq", "/webtables");
  cy.get(selectors.webTables.addRecordBtn).should("be.visible").click();
  fillAndSubmitWebTableRegistrationForm(user);

  // Assert the new record appears in the table
  cy.log("step 5: Assert the record appears in the table");
  verifyTableRow(user);
};

export const EditUserInTable = (user: User) => {
  cy.location("pathname").should("eq", "/webtables");
  // Search for the record and click edit
  cy.get(selectors.webTables.searchBox)
    .should("be.visible")
    .clear()
    .type(user.email);
  // Click the edit button for the matched row
  cy.get(selectors.webTables.tableGroup)
    .filter((_, row) => row.innerText.includes(user.email))
    .should("have.length", 1)
    .within(() => {
      cy.get(selectors.webTables.editButton).should("be.visible").click();
    });

  fillAndSubmitWebTableEditForm(user);
  // clear search box after operation
  cy.get(selectors.webTables.searchBox).should("be.visible").clear();

  cy.log("step 7: Assert updated values");
  // Assert the updated record appears in the table
  verifyTableRow(user);
};

export const DeleteUserInTable = (email: string) => {
  cy.location("pathname").should("eq", "/webtables");
  // Search for the record to delete
  cy.get(selectors.webTables.searchBox)
    .should("be.visible")
    .clear()
    .type(email);
  // Click the delete button for the matched row
  cy.get(selectors.webTables.tableGroup)
    .filter((_, row) => row.innerText.includes(email))
    .should("have.length", 1)
    .within(() => {
      cy.get(selectors.webTables.deleteButton).should("be.visible").click();
    });
  // clear search box after operation
  cy.get(selectors.webTables.searchBox).should("be.visible").clear();

  cy.log("step 9: Assert it no longer exists");
  cy.get(selectors.webTables.tableRow).contains(email).should("not.exist");
};
