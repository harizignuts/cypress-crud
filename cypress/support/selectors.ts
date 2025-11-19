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
    tableRow: (data: string) => {
      return `div.rt-tbody div.rt-tr-group:has(div.rt-td:contains("${data}"))`;
    },
    editButton: 'span[title="Edit"]',
    deleteButton: 'span[title="Delete"]',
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
