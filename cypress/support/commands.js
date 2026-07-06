
Cypress.Commands.add("login", () => {
  const email = Cypress.env("email");
  const password = Cypress.env("password");

  cy.visit("/applynow");
  cy.get('input[name="email"]').should("be.visible").clear().type(email);
  cy.get('button[type="submit"]').should("be.visible").click();
  cy.get('input[name="password"]').should("be.visible").clear().type(password);
  cy.get('button[type="submit"]').should("be.visible").click();
  cy.url({ timeout: 10000 }).should("eq", "https://www.wiseadmit.io/dashboard");
});
