# ParaBank Automation Testing Project

## 1. Project Overview

A web UI and API test automation project developed using Playwright and TypeScript to test the ParaBank demo banking application.

The project covers positive and negative test scenarios, customer registration, login validation, API response validation, and fund transfers.

## 2. Technologies Used

- Playwright
- TypeScript
- Node.js
- REST API Testing
- Visual Studio Code
- GitHub

## 3. Features and Test Coverage

### UI Automation
- Homepage verification
- Successful customer login
- Invalid login validation
- Customer registration
- Accounts Overview verification

### API Testing
- Positive and negative API testing
- Login API validation
- Customer and account validation
- Fund transfer API testing
- HTTP status code validation
- XML response validation

### Cross-Browser Testing

The test suite is configured to run on:
- Chromium
- Firefox
- WebKit

## 4. Project Structure

```text
parabank-playwright-automation/
│
├── tests/
│   ├── api-negative.spec.ts
│   ├── fund-transfer-api.spec.ts
│   ├── homepage.spec.ts
│   ├── login.spec.ts
│   ├── negative-login.spec.ts
│   └── registration.spec.ts
│
├── .env.example
├── .gitignore
├── AI-USAGE.md
├── BUG-REPORTS.md
├── TEST-SCENARIOS.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## 5. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/Abhishek648814/parabank-playwright-automation.git
```

### Step 2: Open the project

```bash
cd parabank-playwright-automation
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Install Playwright browsers

```bash
npx playwright install
```

### Step 5: Configure environment variables

The login and fund-transfer tests require ParaBank demo credentials.

Configure them in PowerShell:

```powershell
$env:PARABANK_USERNAME = "your_username"
$env:PARABANK_PASSWORD = "your_password"
```

The `.env.example` file provides placeholder variable names.

Never commit actual credentials to GitHub.

## 6. Running Tests

Run the complete test suite:

```bash
npm test
```

Run tests in Chromium:

```bash
npm run test:chromium
```

Run tests with a visible browser:

```bash
npm run test:headed
```

Run UI-related tests:

```bash
npx playwright test tests/homepage.spec.ts tests/login.spec.ts tests/negative-login.spec.ts tests/registration.spec.ts
```

Run API-related tests:

```bash
npx playwright test tests/api-negative.spec.ts tests/fund-transfer-api.spec.ts
```

Run a specific test:

```bash
npx playwright test tests/login.spec.ts --project=chromium
```

Check TypeScript compilation:

```bash
npm run typecheck
```

## 7. Test Data Management

- Login credentials are provided through environment variables.
- The registration test generates a unique username using a timestamp.
- The registration test uses predefined demo customer details.
- The fund-transfer test currently uses account IDs configured in the test code.
- The configured source and destination accounts must exist for the fund-transfer test to pass.

## 8. Debugging

To debug a specific test, use:

```bash
npx playwright test tests/login.spec.ts --project=chromium --headed --debug
```

To view the HTML test report:

```bash
npx playwright show-report
```

The Playwright HTML report provides test execution results and failure details.

## 9. Test Execution Results

The project was executed across three browser engines:

- Chromium
- Firefox
- WebKit

The latest recorded execution completed with 8 tests passing in Chromium.

TypeScript compilation also completed successfully using:

```bash
npm run typecheck
```

## 10. Assumptions and Limitations

- This project uses the public ParaBank demo application for educational purposes.
- The demo application is an external service and may experience downtime or data resets.
- Login and fund-transfer tests depend on valid demo credentials.
- The fund-transfer test performs an actual transaction and changes demo account balances.
- The fund-transfer test depends on the configured account IDs remaining available.
- Test results may vary depending on the availability and behavior of the public demo application.

## 11. Learning Outcomes

- Playwright automation fundamentals
- TypeScript for test automation
- Locators and assertions
- UI workflow automation
- Positive and negative testing
- REST API testing
- HTTP response validation
- Environment variable management
- Cross-browser testing

## 12. Author

Abhishek Rathod

Software Engineer | Aspiring QA Automation Engineer
