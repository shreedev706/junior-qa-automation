/**
 * LoginPage.js
 * Page Object Model for the WiseAdmit ApplyNow sign-in page.
 * URL: https://www.wiseadmit.io/applynow
 *
 * Flow:
 *   1. Enter email → click Login → password field appears (no URL change)
 *   2. Enter password → click Login → redirects to /dashboard
 */

class LoginPage {
  // ---------------------------------------------------------------------------
  // Selectors
  // ---------------------------------------------------------------------------

  emailInput() {
    return cy.get('input[name="email"]');
  }

  passwordInput() {
    return cy.get('input[name="password"]');
  }

  // Same button is reused for both step 1 (continue) and step 2 (submit)
  loginButton() {
    return cy.get('button[type="submit"]');
  }

  // Error shown when email is not registered — "Failed to get student"
  invalidEmailError() {
    return cy.contains("Failed to get student");
  }

  // Error shown when password is wrong — capital C confirmed via manual testing
  invalidCredentialError() {
    return cy.contains("Invalid Credentials");
  }

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  visit() {
    cy.visit("/applynow");
  }

  enterEmail(email) {
    this.emailInput()
      .should("be.visible")
      .clear()
      .type(email, { parseSpecialCharSequences: false });
  }

  // Step 1 submit — triggers password field to appear
  continueToPassword() {
    this.loginButton().should("be.visible").click();
    // Wait for password field before any further actions
    this.passwordInput().should("be.visible");
  }

  enterPassword(password) {
    this.passwordInput().should("be.visible").clear().type(password);
  }

  // Step 2 submit — triggers authentication
  submitLogin() {
    this.loginButton().should("be.visible").click();
  }

  // Full login helper used by TC01
  login(email, password) {
    this.visit();
    this.enterEmail(email);
    this.continueToPassword();
    this.enterPassword(password);
    this.submitLogin();
  }
}

export default LoginPage;
