

class LoginPage {
 

  emailInput() {
    return cy.get('input[name="email"]');
  }

  passwordInput() {
    return cy.get('input[name="password"]');
  }


  loginButton() {
    return cy.get('button[type="submit"]');
  }


  invalidEmailError() {
    return cy.contains("Failed to get student");
  }


  invalidCredentialError() {
    return cy.contains("Invalid Credentials");
  }

  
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
