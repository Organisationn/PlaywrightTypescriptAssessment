# Playwright TypeScript Automation Framework

This project automates end-to-end scenarios for the Saucedemo application using **Playwright + TypeScript** with Page Object Model (POM) design pattern.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- GitHub Actions
- JSON Test Data
- MySQL (for DB-driven test execution)
- dotenv

---

## Framework Features
✅ Page Object Model (POM)

✅ JSON driven test execution

✅ Database driven test execution

✅ Environment variable handling using `.env`

✅ GitHub Actions CI integration

✅ TypeScript interfaces for test data validation

✅ HTML reports

---

## Project Structure

```bash
pages/
    loginPage.ts
    homePage.ts
    cartPage.ts
    checkoutPage.ts

tests/
    checkoutJson.spec.ts
    checkoutDb.spec.ts

utils/
    dbHelper.ts
    interfaces.ts

testdata.json
playwright.config.ts
.env
package.json
README.md

Test Scenarios Covered
UI Scenarios
* Login with valid credentials
* Add product to cart
* Complete checkout flow
* Verify successful order placement
* Logout verification
* Invalid login validation

JSON Driven Testing
Test data stored in:
testdata.json

Example:
{
  "firstname": "Manorama",
  "lastname": "Sahoo",
  "zipcode": "560037"
}

Database Driven Testing
Test data can also be fetched dynamically from MySQL database.
Example query:
SELECT * FROM user_data_two WHERE id = ?

Environment Variables
Create .env file:
BASE_URL=https://www.saucedemo.com
APP_USERNAME=standard_user
APP_PASSWORD=
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME_TWO=test_db

Installation
Clone repository:
git clone https://github.com/Organisationn/PlaywrightTypescriptAssessment.git
Install dependencies:
npm install
Install Playwright browsers:
npx playwright install

Run Tests
Run all tests:
npx playwright test

Run specific test:
npx playwright test tests/checkoutFlow.spec.ts

Run in headed mode:
npx playwright test --headed

View Report
npx playwright show-report

CI/CD Integration
GitHub Actions workflow automatically runs tests on:

* Push to main branch
* Pull requests
Workflow file:
.github/workflows/playwright.yml

Key TypeScript Concepts Used
* Classes
* Interfaces
* Type aliases
* Async/Await
* Promise handling
* Import/Export modules

Author
Manorama Sahoo
QA Automation Engineer | Playwright | TypeScript | API Testing | CI/CD
