/**
 * commands.js
 * Custom Cypress commands available globally across all spec files.
 */

/**
 * cy.login()
 * Performs a full sign-in using credentials from cypress.env.json.
 * Use this in any future test file that requires an authenticated session.
 *
 * Usage: cy.login()
 */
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
