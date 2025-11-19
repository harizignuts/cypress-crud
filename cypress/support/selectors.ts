export const selectors = {
  home: {
    logo: 'header > a > img[src="/images/Toolsqa.jpg"]',
    cardBody: ".card-body h5",
    card: ".card.mt-4.top-card",
  },

  elements: {
    elementText: ".element-list span[class='text']",
    element: '.element-list li[class="btn btn-light "]',
  },

  webTables: {
    addRecordBtn: "#addNewRecordButton",
    searchBox: "#searchBox",
    editButton: 'span[title="Edit"]',
    deleteButton: 'span[title="Delete"]',
    tableGroup: ".rt-tr-group",
    tableCell: ".rt-td",
    tableRow: ".rt-tr",
  },

  registrationForm: {
    firstNameInput: "#firstName",
    lastNameInput: "#lastName",
    emailInput: "#userEmail",
    ageInput: "#age",
    salaryInput: "#salary",
    departmentInput: "#department",
    submitBtn: "#submit",
  },
};
