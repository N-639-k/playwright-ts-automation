🧪 Playwright TypeScript Automation Framework

A scalable End-to-End Test Automation Framework built using Playwright + TypeScript implementing industry-standard QA practices such as Page Object Model, reusable utilities, reporting, and automated screenshots.

🚀 Project Overview

This framework automates the complete user purchase flow on the SauceDemo e-commerce application:

✅ Login
✅ Product selection
✅ Add to cart
✅ Checkout process
✅ Order completion
✅ Logout validation

The project demonstrates real-world automation architecture suitable for enterprise QA environments.

🏗️ Framework Design

Page Object Model (POM)

Reusable utilities

Test data separation (JSON)

Auto screenshots for each major step

HTML reporting

Failure screenshots & trace recording

Clean folder structure

📂 Project Structure
playwright-ts-automation
│
├── tests/              → Test cases
├── pages/              → Page Object classes
├── utils/              → Screenshot & helper utilities
├── fixtures/           → Base test setup
├── test-data/          → Test data (JSON)
├── playwright.config.ts
└── package.json
⚙️ Tech Stack

Playwright

TypeScript

Node.js

Page Object Model

HTML Reports

▶️ Execution

Install dependencies:

npm install

Run tests:

npx playwright test

Open report:

npx playwright show-report
📸 Reporting Features

Automatic screenshots at each major step

Failure screenshots

Execution video recording

Trace viewer for debugging

👨‍💻 Author

Naveen Kumar
QA Automation Engineer | Playwright  JS & TS Automation | API Testing | 
