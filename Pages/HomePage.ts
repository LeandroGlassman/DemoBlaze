import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly productCards: Locator;
  readonly cartLink: Locator;
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly welcomeLink: Locator;
  readonly loginModal: Locator;
  readonly signUpModal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.phonesCategory = page.getByRole('link', { name: 'Phones' });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops' });
    this.productCards = page.locator('.card');
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: true }); 
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.welcomeLink = page.getByRole('link', { name: 'Welcome' });
    this.loginModal = page.getByRole('dialog', { name: 'Log in' });
    this.signUpModal = page.getByRole('dialog', { name: 'Sign up' });
  }

  async goto(url?: string) {
    const targetUrl = url || '/';
    try {
      await this.page.goto(targetUrl, {
        waitUntil: 'networkidle',
        timeout: 60000
      });
    } catch (error) {
      // Retry with different wait strategy
      await this.page.goto(targetUrl, {
        waitUntil: 'load',
        timeout: 60000
      });
    }
  }

  async selectFirstProduct() {
    await this.productCards.first().locator('a').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async addFirstProductToCart() {
    await this.selectFirstProduct();
    await this.page.getByRole('link', { name: 'Add to cart' }).waitFor({ state: 'visible' });
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async goToLogin() {
    await this.loginLink.click();
    await this.loginModal.waitFor({ state: 'visible' });
  }

  async goToSignUp() {
    await this.signupLink.click();
    await this.signUpModal.waitFor({ state: 'visible' });
  }

  async expectUserLoggedIn() {
    await expect(this.welcomeLink).toBeVisible();
  }
}