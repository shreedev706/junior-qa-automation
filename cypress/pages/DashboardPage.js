/**
 * DashboardPage.js
 * Page Object for asserting successful login on the WiseAdmit dashboard.
 * URL after login: https://www.wiseadmit.io/dashboard
 */

class DashboardPage {
  // ---------------------------------------------------------------------------
  // Selectors
  // ---------------------------------------------------------------------------

  // The dashboard URL is the primary assertion after login
  // Add a DOM element selector here once you inspect the dashboard page
  // e.g. cy.get('[data-testid="dashboard-heading"]') or cy.get('.dashboard-nav')
  dashboardContainer() {
    return cy.get("body", { timeout: 10000 });
  }

  // ---------------------------------------------------------------------------
  // Assertions
  // ---------------------------------------------------------------------------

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
