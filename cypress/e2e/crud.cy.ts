import {
  addUserToTable,
  DeleteUserInTable,
  EditUserInTable,
  visitWebTablesPage,
} from "../support/test-helpers/webTable";
import { User } from "../support/types/user";

describe("CRUD Operations on Web Tables", () => {
  let user: User;

  beforeEach(() => {
    cy.visit("/");
    // Load user fixture before each test
    cy.fixture("user").then((data) => {
      user = { ...data };
      cy.wrap(user).as("user");
    });
  });

  afterEach(() => {
    // Clean up after each test
    cy.visit("/");
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  it("should perform CRUD operations on web tables", () => {
    // Step 1: Visit Home Page
    cy.log("step 1: Visit https://demoqa.com");
    // Nevigate to Web Tables Page
    visitWebTablesPage();

    // Add a New Record
    cy.log("step 4: Add a new record using the form");
    addUserToTable(user);

    // Edit the Record
    cy.log("step 6: Edit the record");
    // updated fields
    const updatedFields: User = {
      ...user,
      firstName: "UpdatedFirstName",
      lastName: "UpdatedLastName",
      age: 30,
      salary: 60000,
      department: "UpdatedDepartment",
    };
    EditUserInTable(updatedFields);

    // Delete the Record
    cy.log("step 8: Delete the record");
    const emailToDelete: string = updatedFields.email;
    DeleteUserInTable(emailToDelete);
  });
});
