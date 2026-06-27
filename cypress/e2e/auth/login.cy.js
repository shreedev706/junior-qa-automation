/**
 * login.cy.js
 * Sign-In automation suite for WiseAdmit ApplyNow.
 *
 * Test Cases:
 *   TC01 — Valid credentials → successful login
 *   TC02 — Invalid (unregistered) email → error message
 *   TC03 — Valid email + wrong password → error message
 *   TC04 — Empty email → login button disabled
 *   TC05 — Empty password → login button disabled
 *   TC06 — SQL injection in email → error message
 */

import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

describe("WiseAdmit Sign-In", () => {
  let data;

  // Load fixture data AND visit page before each test
  // Using beforeEach (not before) ensures fixture data is available in every test
  beforeEach(() => {
    cy.fixture("loginData").then((fixtureData) => {
      data = fixtureData;
    });
    loginPage.visit();
  });

  it("debug env", () => {
    cy.log("email:", Cypress.env("email"));
    cy.log("password:", Cypress.env("password"));
  });

  // ---------------------------------------------------------------------------
  // TC01 — Positive: valid credentials should redirect to dashboard
  // ---------------------------------------------------------------------------
  it("TC01: should login successfully with valid credentials", () => {
    loginPage.login(Cypress.env("email"), Cypress.env("password"));
    dashboardPage.assertLoginSuccess();
  });

  // ---------------------------------------------------------------------------
  // TC02 — Negative: unregistered email should show error
  // ---------------------------------------------------------------------------
  it("TC02: should show error for invalid (unregistered) email", () => {
    loginPage.enterEmail(data.invalidEmail);
    loginPage.loginButton().click();
    loginPage.invalidEmailError().should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TC03 — Negative: correct email but wrong password should show error
  // ---------------------------------------------------------------------------
  it("TC03: should show error for wrong password", () => {
    loginPage.enterEmail(Cypress.env("email"));
    loginPage.continueToPassword();
    loginPage.enterPassword(data.invalidPassword);
    loginPage.submitLogin();

    // "Invalid Credentials" — capital C confirmed via manual testing
    loginPage.invalidCredentialError().should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TC04 — Negative: empty email field → login button must be disabled
  // ---------------------------------------------------------------------------
  it("TC04: should disable login button when email is empty", () => {
    loginPage.loginButton().should("be.disabled");
  });

  // ---------------------------------------------------------------------------
  // TC05 — Negative: email entered but password empty → button still disabled
  // ---------------------------------------------------------------------------
  it("TC05: should disable login button when password is empty", () => {
    loginPage.enterEmail(Cypress.env("email"));
    loginPage.continueToPassword();
    loginPage.loginButton().should("be.disabled");
  });

  // ---------------------------------------------------------------------------
  // TC06 — Negative: SQL injection in email field should not bypass auth
  // ---------------------------------------------------------------------------
  // TC06 — Negative: malformed/script injection in email field
  // TC06 — Negative: malformed/script injection in email field
  // TC06 — Negative: malformed/script injection in email field
  // TC06 — Negative: malformed/script injection in email field
  // TC06 — Negative: malformed/script injection in email field
  // TC06 — Negative: XSS/script injection should not submit the form
  it("TC06: should not proceed with script injection in email field", () => {
    loginPage.enterEmail("<script>alert('xss')</script>");
    loginPage.loginButton().click();

    // Form should not proceed — password field must NOT appear
    loginPage.passwordInput().should("not.exist");

    // Page should stay on /applynow — no navigation
    cy.url().should("include", "/applynow");
  });
});
