# ParaBank Automation Testing Project

## Project Overview

An end-to-end test automation project built using Playwright and TypeScript to validate the functionality of the ParaBank demo banking application.

The project covers UI automation, API testing, positive and negative test scenarios, and basic regression testing.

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
- Page element and navigation verification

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
│   ├── css-selectors.spec.ts
│   ├── example.spec.ts
│   ├── fund-transfer-api.spec.ts
│   ├── login.spec.ts
│   ├── negative-login.spec.ts
│   └── registration.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
├── README.md
└── AI-USAGE.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project

```bash
cd parabank-automation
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

Set your ParaBank demo credentials in PowerShell:

```powershell
$env:PARABANK_USERNAME = "your_username"
$env:PARABANK_PASSWORD = "your_password"
```

Never upload actual credentials to GitHub.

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

Playwright generates test reports containing execution results and failure information.

## Learning Outcomes

- Understanding Playwright fundamentals.
- Writing automation scripts using TypeScript.
- Working with locators and assertions.
- Automating web application workflows.
- Performing positive and negative testing.
- Testing REST APIs.
- Validating HTTP responses.
- Working with environment variables.
- Understanding basic regression testing.

## Important Notes

This project uses the public ParaBank demo application for educational purposes.

The fund transfer test performs an actual transaction within the demo application and changes account balances.

The public demo environment may experience downtime or data resets. Test results may therefore depend on server availability and account data.

## Author

Abhishek Rathod

Software Engineer | Aspiring QA Automation Engineer