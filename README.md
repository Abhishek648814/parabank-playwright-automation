# ParaBank Automation Testing Project

## Project Overview

A web and API test automation project developed using Playwright and TypeScript to test the ParaBank demo banking application.

The project covers positive and negative test scenarios, UI automation, API testing, customer registration, login validation, and fund transfers.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- REST API Testing
- Visual Studio Code
- Git and GitHub

## Features and Test Coverage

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

## Project Structure

```text
parabank-automation/
│
├── tests/
│   ├── api-negative.spec.ts
│   ├── fund-transfer-api.spec.ts
│   ├── homepage.spec.ts
│   ├── login.spec.ts
│   ├── negative-login.spec.ts
│   └── registration.spec.ts
│
├── .gitignore
├── AI-USAGE.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/Abhishek648814/parabank-playwright-automation.git
```

### 2. Open the project folder

```bash
cd parabank-playwright-automation
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Configure environment variables

The login and fund-transfer tests require ParaBank demo credentials.

Set them in PowerShell:

```powershell
$env:PARABANK_USERNAME = "your_username"
$env:PARABANK_PASSWORD = "your_password"
```

Do not upload actual credentials to GitHub.

## Running Tests

Run all tests:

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

Run a specific test:

```bash
npx playwright test tests/login.spec.ts --project=chromium
```

Check TypeScript compilation:

```bash
npm run typecheck
```

## Test Reports

Generate the HTML report:

```bash
npm run test:report
```

Playwright generates HTML reports containing test execution results and failure details.

## Test Execution Results

The project has been tested across three browser engines:

- Chromium
- Firefox
- WebKit

All 8 tests passed in each browser during the latest successful test runs.

TypeScript compilation also completed successfully.

## Important Notes

- This project uses the public ParaBank demo application for educational purposes.
- The fund-transfer test performs an actual transaction in the demo application and changes account balances.
- The fund-transfer test currently uses account IDs configured in the test code. These accounts must exist for the test to pass.
- The public demo environment may experience downtime or data resets. Test results depend on server availability and account data.

## Learning Outcomes

- Playwright automation fundamentals
- TypeScript basics for test automation
- Locators and assertions
- UI workflow automation
- Positive and negative testing
- REST API testing
- HTTP response validation
- Environment variable management
- Cross-browser testing

## Author

Abhishek Rathod

Software Engineer | Aspiring QA Automation Engineer
