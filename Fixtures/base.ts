import { test as base } from '@playwright/test';
import { CartPage } from '../Pages/CartPage';
import { CheckoutForm } from '../Pages/CheckoutForm';
import { HomePage } from '../Pages/HomePage';
import { LoginForm } from '../Pages/LoginForm';
import { SignUpForm } from '../Pages/SignUpForm';
import { ContactForm } from '../Pages/ContactForm';
import { ProductDetailsPage } from '../Pages/ProductDetailsPage';

//fixtures in Playwright help us write less code, 
//keep tests clean, and ensure reliable, reusable setups.
type MyFixtures = {
  cartPage: CartPage;
  checkoutForm: CheckoutForm;
  homePage: HomePage;
  loginForm: LoginForm;
  signUpForm: SignUpForm;
  productDetailsPage: ProductDetailsPage;
  contactForm : ContactForm;
};

export const test = base.extend<MyFixtures>({
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutForm: async ({ page }, use) => {
    const checkoutPage = new CheckoutForm(page);
    await use(checkoutPage);
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  loginForm: async ({ page }, use) => {
    const loginForm = new LoginForm(page);
    await use(loginForm);
  },

  signUpForm: async ({ page }, use) => {
    const signUpForm = new SignUpForm(page);
    await use(signUpForm);
  },

  contactForm: async ({ page }, use) => {
    const contactForm = new ContactForm(page);
    await use(contactForm);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  }
});

export { expect } from '@playwright/test';