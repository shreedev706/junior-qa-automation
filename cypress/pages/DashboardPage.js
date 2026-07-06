

class DashboardPage {
 
  dashboardContainer() {
    return cy.get("body", { timeout: 10000 });
  }



  assertLoginSuccess() {
    // URL must change to /dashboard after successful login
    cy.url({ timeout: 10000 }).should(
      "eq",
      "https://www.wiseadmit.io/dashboard",
    );

    // Confirm the page body is visible (update with a specific dashboard element)
    this.dashboardContainer().should("be.visible");
  }
}

export default DashboardPage;
