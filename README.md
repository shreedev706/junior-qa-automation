# WiseAdmit ApplyNow — Sign-In QA Automation

Cypress automation suite for the WiseAdmit student sign-in flow using the Page Object Model (POM).

---

## Tech Stack

- [Cypress](https://www.cypress.io/) — automation framework
- JavaScript — test language
- Page Object Model (POM) — design pattern
- Fixtures — test data management
- `cypress.env.json` — secure credential storage (gitignored)

---

## Project Structure

```
cypress/
├── e2e/
│   └── auth/
│       └── login.cy.js        # All sign-in test specs (TC01–TC06)
├── pages/
│   ├── LoginPage.js           # Selectors + actions for sign-in page
│   └── DashboardPage.js       # Post-login assertions
├── fixtures/
│   └── loginData.json         # Invalid inputs and injection strings
└── support/
    ├── commands.js            # Custom cy.login() command
    └── e2e.js                 # Global imports
cypress.config.js              # Base URL, viewport, timeout config
cypress.env.json               # Real credentials — GITIGNORED
.gitignore
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/wiseadmit-qa.git
cd wiseadmit-qa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your credentials

Create a `cypress.env.json` file in the project root (this file is gitignored and must never be committed):

```json
{
  "email": "your_registered_email@example.com",
  "password": "your_password"
}
```

> You must sign up at https://www.wiseadmit.io/applynow before running the tests.

---

## Running the Tests

### Open Cypress Test Runner (interactive)

```bash
npm run cy:open
```

### Run all tests headlessly

```bash
npm run cy:run
```

### Run only the sign-in suite

```bash
npm run cy:run:auth
```

---

## Test Cases

| ID   | Scenario                      | Type     | Expected Result                |
| ---- | ----------------------------- | -------- | ------------------------------ |
| TC01 | Valid credentials             | Positive | Redirects to `/dashboard`      |
| TC02 | Unregistered email            | Negative | Shows "Failed to get student"  |
| TC03 | Valid email + wrong password  | Negative | Shows "Invalid Credentials"    |
| TC04 | Empty email field             | Negative | Login button is disabled       |
| TC05 | Email entered, password empty | Negative | Login button remains disabled  |
| TC06 | SQL injection in email field  | Negative | Shows error, auth not bypassed |

📊 **Full test case sheet:** [Google Sheets — WiseAdmit QA Test Cases](https://docs.google.com/spreadsheets/d/1ca8s7QvOqjK8ycF5HhJc0d-3an5C3CV71HfUxgHAPIc/edit?usp=sharing)

---

## 5 Things That Could Break the Sign-In Process in the Future

1. **Selector changes** — If the dev team renames `input[name="email"]` or `input[name="password"]`, all tests will break. Use `data-testid` attributes for stability.
2. **Error message text changes** — The suite asserts exact strings like `"Invalid Credentials"`. Any copy change (capitalisation, wording) will cause false failures.
3. **Two-step flow becoming one-step** — The current flow requires clicking Login twice. If this is consolidated into a single form, `continueToPassword()` will fail.
4. **Rate limiting or CAPTCHA** — Repeated failed login attempts in CI may trigger bot protection, blocking the negative test cases.
5. **Session/cookie changes** — If the app starts requiring cookie consent dialogs or changes its auth token strategy, the post-login URL assertion may not resolve correctly.

---

## 5 Improvements for the WiseAdmit Website

1. **Add `data-testid` attributes** to all interactive elements (inputs, buttons, error messages) to make automation resilient to UI redesigns.
2. **Consistent error messaging** — "Failed to get student" is a developer-facing string. Replace with user-friendly copy like "No account found with this email."
3. **Show password toggle** — A show/hide button on the password field improves usability, especially on mobile.
4. **Password strength indicator** during sign-up to prevent weak passwords that could compromise accounts.
5. **Rate limiting feedback** — If a user enters the wrong password multiple times, display a clear message like "Too many attempts. Please try again in 5 minutes" instead of silently blocking.

---

## Security Notes

- Credentials are stored in `cypress.env.json` which is listed in `.gitignore`
- No credentials appear in fixture files, spec files, or page objects
- `cypress.env.json` must be created manually by each developer — it is never committed to the repository
