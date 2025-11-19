import { selectors } from "../selectors";
import { User } from "../types/user";

// Generic input handler
export const selectAndType = (selector: string, value: string) => {
  cy.get(selector)
    .should("be.visible")
    .clear()
    .type(String(value))
    .should("have.value", String(value));
};

// Map form fields → selectors
const fieldMap: Record<keyof User, string> = {
  firstName: selectors.registrationForm.firstNameInput,
  lastName: selectors.registrationForm.lastNameInput,
  email: selectors.registrationForm.emailInput,
  age: selectors.registrationForm.ageInput,
  salary: selectors.registrationForm.salaryInput,
  department: selectors.registrationForm.departmentInput,
};

// Universal form filler (for create + edit)
export const fillForm = (data: Partial<User>) => {
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && fieldMap[key as keyof User]) {
      selectAndType(fieldMap[key as keyof User], String(value));
    }
  });
};

// Fills and submits — for CREATE
export const fillAndSubmitWebTableRegistrationForm = (user: User) => {
  fillForm(user);
  cy.get(selectors.registrationForm.submitBtn).should("be.visible").click();
};

// Fills edit form — for UPDATE
export const fillAndSubmitWebTableEditForm = (updatedFields: Partial<User>) => {
  fillForm(updatedFields);
  cy.get(selectors.registrationForm.submitBtn).should("be.visible").click();
};
