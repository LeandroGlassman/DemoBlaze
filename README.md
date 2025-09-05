# Playwright Automation Framework

A comprehensive end-to-end testing framework built with Playwright and TypeScript for testing the DemoBlaze e-commerce application.

## 🚀 Project Overview

This project implements automated tests for key user flows on the DemoBlaze demo site (https://www.demoblaze.com), including:
- User registration and authentication
- Product purchase workflow  
- Contact form functionality

The framework follows the Page Object Model pattern with custom fixtures for clean, maintainable test code.

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/LeandroGlassman/DemoBlaze.git
   cd Automation
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 🏗️ Project Structure

```
Automation/
├── Fixtures/
│   └── base.ts              # Custom fixtures for dependency injection
├── Pages/
│   ├── HomePage.ts          # Home page interactions
│   ├── CartPage.ts          # Shopping cart functionality
│   ├── LoginForm.ts         # Login modal handling
│   ├── SignUpForm.ts        # Registration with user generation
│   ├── CheckoutForm.ts      # Purchase completion
│   └── ContactForm.ts       # Contact message functionality
├── tests/
│   ├── signUpTests/         # User registration tests
│   ├── purchaseTests/       # Complete purchase workflow
│   └── contactFormTests/    # Contact form submission
├── playwright.config.ts     # Playwright configuration
└── package.json
```

## ▶️ Running Tests

**Run all tests:**
```bash
npx playwright test
```

**Run specific test suite:**
```bash
npx playwright test tests/signUpTests/
npx playwright test tests/purchaseTests/
npx playwright test tests/contactFormTests/
```

**Run tests in headed mode (see browser):**
```bash
npx playwright test --headed
```

**View test report:**
```bash
npx playwright show-report
```

## 🧪 Test Coverage

### Sign Up Tests
- **User Registration Flow**: Creates random users with timestamp-based usernames, verifies successful registration and subsequent login

### Purchase Tests  
- **Complete E2E Purchase**: Full workflow from login → add product → checkout → payment completion
- **Alert Handling**: Manages browser alerts and SweetAlert confirmations

### Contact Form Tests
- **Message Submission**: Tests contact form functionality with validation of success messages

## ✨ Key Features

- **Page Object Model**: Clean separation of test logic and page interactions
- **Custom Fixtures**: Dependency injection pattern for reusable page objects
- **Dynamic User Generation**: Timestamp-based unique user creation
- **Robust Alert Handling**: Comprehensive dialog and alert management
- **Firefox Testing**: Configured for Firefox browser testing
- **Resilient Waits**: Strategic use of network idle and element state waits

## ⚙️ Configuration

The framework is configured with:
- **Base URL**: https://www.demoblaze.com
- **Timeouts**: 120s test timeout, 60s navigation timeout
- **Browser**: Firefox (Desktop)
- **Retry Strategy**: 2 retries on CI, 0 locally
- **Reports**: HTML reporter with trace collection on failures

## 🔄 Next Steps

The framework provides a solid foundation and could be enhanced with:

- **Centralized Test Data**: Extract credentials and test data to configuration files
- **Enhanced Error Handling**: Add more robust retry patterns and error recovery
- **Utility Functions**: Create helper methods for common test patterns like login flows
- **Improved Locators**: Standardize to semantic selectors throughout
- **API Integration**: Add API utilities for faster test setup and data management
- **Visual Testing**: Implement screenshot comparison for UI regression testing
- **Parallel Execution**: Optimize for faster test execution across multiple workers

## 📝 Notes

- The framework intentionally avoids `test.step()` due to compatibility issues with the current test structure
- Test credentials are hardcoded for simplicity in this demo environment
- Dialog handling is implemented for both basic browser alerts and SweetAlert confirmations