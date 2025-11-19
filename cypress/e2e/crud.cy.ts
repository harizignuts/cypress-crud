import { selectors } from "../support/selectors";

describe("CRUD Operations on Web Tables", () => {
  const user = {
    firstName: "Hari",
    lastName: "Malam",
    email: "hari.malam@example.com",
    age: "30",
    salary: "50000",
    department: "Engineering",
  };
  it("should perform CRUD operations on web tables", () => {
    cy.log("step 1: Visit https://demoqa.com");
    cy.visit("/");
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

    cy.log("step 4: Add a new record using the form");
    cy.get(selectors.webTables.addRecordBtn).should("be.visible").click();

    cy.get(selectors.registrationForm.firstNameInput)
      .should("be.visible")
      .clear()
      .type(user.firstName)
      .should("have.value", user.firstName);

    cy.get(selectors.registrationForm.lastNameInput)
      .should("be.visible")
      .clear()
      .type(user.lastName)
      .should("have.value", user.lastName);

    cy.get(selectors.registrationForm.emailInput)
      .should("be.visible")
      .clear()
      .type(user.email)
      .should("have.value", user.email);

    cy.get(selectors.registrationForm.ageInput)
      .should("be.visible")
      .clear()
      .type(user.age)
      .should("have.value", user.age);

    cy.get(selectors.registrationForm.salaryInput)
      .should("be.visible")
      .clear()
      .type(user.salary)
      .should("have.value", user.salary);
    cy.get(selectors.registrationForm.departmentInput)
      .should("be.visible")
      .clear()
      .type(user.department)
      .should("have.value", user.department);

    cy.get(selectors.registrationForm.submitBtn).should("be.visible").click();

    cy.log("step 5: Edit the record");
    cy.location("pathname").should("eq", "/webtables");
    cy.get(selectors.webTables.searchBox)
      .should("be.visible")
      .clear()
      .type(user.email);

    cy.get(selectors.webTables.tableRow(user.email))
      .should("be.visible")
      .contains(user.email);
    cy.get(selectors.webTables.searchBox).should("be.visible").clear();

    cy.log("step 6: Edit the record");
    const newUser = {
      firstName: "Edited-Hari",
      lastName: "Edited-Malam",
      age: "35",
      salary: "60000",
      department: "Edited-Engineering",
    };

    cy.get(selectors.webTables.searchBox)
      .should("be.visible")
      .clear()
      .type(user.email);

    cy.get(selectors.webTables.tableRow(user.email))
      .should("be.visible")
      .within(() => {
        cy.get(selectors.webTables.editButton).should("be.visible").click();
      });

    if (newUser.firstName) {
      cy.get(selectors.registrationForm.firstNameInput)
        .should("be.visible")
        .clear()
        .type(newUser.firstName)
        .should("have.value", newUser.firstName);
    }

    if (newUser.lastName) {
      cy.get(selectors.registrationForm.lastNameInput)
        .should("be.visible")
        .clear()
        .type(newUser.lastName)
        .should("have.value", newUser.lastName);
    }
    if (newUser.age) {
      cy.get(selectors.registrationForm.ageInput)
        .should("be.visible")
        .clear()
        .type(newUser.age)
        .should("have.value", newUser.age);
    }
    if (newUser.salary) {
      cy.get(selectors.registrationForm.salaryInput)
        .should("be.visible")
        .clear()
        .type(newUser.salary)
        .should("have.value", newUser.salary);
    }

    if (newUser.department) {
      cy.get(selectors.registrationForm.departmentInput)
        .should("be.visible")
        .clear()
        .type(newUser.department)
        .should("have.value", newUser.department);
    }

    cy.get(selectors.registrationForm.submitBtn).should("be.visible").click();

    cy.log("step 7: Assert updated values");
    cy.location("pathname").should("eq", "/webtables");
    cy.get(selectors.webTables.searchBox)
      .should("be.visible")
      .clear()
      .type(user.email);

    cy.get(selectors.webTables.tableRow(user.email))
      .should("be.visible")
      .within(() => {
        if (newUser.firstName) {
          cy.contains(newUser.firstName).should("be.visible");
        }
        if (newUser.lastName) {
          cy.contains(newUser.lastName).should("be.visible");
        }
        if (newUser.age) {
          cy.contains(newUser.age).should("be.visible");
        }
        if (newUser.salary) {
          cy.contains(newUser.salary).should("be.visible");
        }
        if (newUser.department) {
          cy.contains(newUser.department).should("be.visible");
        }
      });

    cy.get(selectors.webTables.searchBox).should("be.visible").clear();

    cy.log("step 8: Delete the record");
    cy.get(selectors.webTables.searchBox)
      .should("be.visible")
      .clear()
      .type(user.email);

    cy.get(selectors.webTables.tableRow(user.email))
      .should("be.visible")
      .within(() => {
        cy.get(selectors.webTables.deleteButton).should("be.visible").click();
      });

    cy.get(selectors.webTables.searchBox).should("be.visible").clear();

    cy.log("step 9: Assert it no longer exists");
    cy.get(selectors.webTables.tableRow(user.email)).should("not.exist");
  });
});
