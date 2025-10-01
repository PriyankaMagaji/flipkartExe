# Flipkart E2E Playwright Automation

This project automates end-to-end (E2E) testing of Flipkart's product flow using Playwright and TypeScript.

## Features
- Search for products
- Apply brand, price, and rating filters
- Select a product and handle new tab navigation
- Extract product details
- Add product to cart and validate cart
- Simulate checkout and payment failure
- Validate failed order in order history

## Project Structure
```
flipkart-e2e/
├── fixtures/              # Test data (JSON)
├── src/
│   └── pages/            # Page Object Models
├── tests/                # Test specs
├── playwright.config.ts  # Playwright config
├── package.json          # NPM dependencies
├── tsconfig.json         # TypeScript config
```

## Getting Started

### 1. Install dependencies
```
npm install
```

### 2. Install Playwright browsers
```
npx playwright install
```

### 3. Run tests
```
npx playwright test
```

### 4. Run tests in headed mode (for debugging)
```
npx playwright test --headed
```

## Environment Variables
Create a `.env` file in the root directory if needed. Example:
```
BASE_URL=https://www.flipkart.com
PRODUCT_NAME=iPhone 14
```

## Notes
- Make sure your network allows Playwright to download browsers and access Flipkart.
- Update selectors in page objects if Flipkart's UI changes.
- Test data is in `fixtures/product.json`.

## Troubleshooting
- If you see SSL errors, set `NODE_TLS_REJECT_UNAUTHORIZED=0` in your environment (not recommended for production).
- If selectors fail, inspect the Flipkart page and update the selectors in the corresponding page object.

## Generating Test Reports

### Allure Report
This project supports Allure reporting for enhanced test results visualization.

1. Run tests with Allure results output:
   ```
   npx playwright test --reporter=line,allure-playwright
   ```
2. Generate the Allure HTML report:
   ```
   npx allure generate allure-results --clean -o allure-report
   ```
3. Open the Allure report in your browser:
   ```
   npx allure open allure-report
   ```

> Make sure you have Allure CLI installed globally (`npm install -g allure-commandline`) or use the npx commands above.

## Author
- Priyanka Shiralkar
