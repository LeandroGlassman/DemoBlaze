import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly phonesCategory: Locator;
  readonly laptopsCategory: Locator;
  readonly monitorsCategory: Locator;
  readonly productCards: Locator;
  readonly nextButton: Locator;
  readonly previousButton: Locator;
  readonly cartLink: Locator;
  readonly loginLink: Locator;
  readonly signupLink: Locator;
  readonly contactLink: Locator;
  readonly welcomeLink: Locator;
  readonly loginModal: Locator;
  readonly signUpModal: Locator;
  readonly contactModal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.phonesCategory = page.getByRole('link', { name: 'Phones' });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops' });
    this.monitorsCategory = page.getByRole('link', { name: 'Monitors' });
    this.productCards = page.locator('.card');
    this.nextButton = page.locator('#next2');
    this.previousButton = page.locator('#prev2');
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: true }); 
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.contactLink = page.getByRole('link', { name: 'Contact' });
    this.welcomeLink = page.getByRole('link', { name: 'Welcome' });
    this.loginModal = page.getByRole('dialog', { name: 'Log in' });
    this.signUpModal = page.getByRole('dialog', { name: 'Sign up' });
    this.contactModal = page.getByRole('dialog', { name: 'New message' });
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

  async selectCategory(category: 'Phones' | 'Laptops' | 'Monitors') {
    switch (category) {
      case 'Phones':
        await this.phonesCategory.click();
        break;
      case 'Laptops':
        await this.laptopsCategory.click();
        break;
      case 'Monitors':
        await this.monitorsCategory.click();
        break;
    }
  }

  async selectProduct(productName: string) {
    await this.page.locator(`a:has-text("${productName}")`).click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectFirstProduct() {
    await this.productCards.first().locator('a').first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async addProductToCart(productName: string) {
    await this.selectProduct(productName);
    await this.page.getByRole('link', { name: 'Add to cart' }).waitFor({ state: 'visible' });
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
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

  async goToContact() {
    await this.contactLink.click();
    await this.contactModal.waitFor({ state: 'visible' });
  }

  async expectProductsVisible() {
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async expectUserLoggedIn() {
    await expect(this.welcomeLink).toBeVisible();
  }

  async expectUserNotLoggedIn() {
    await expect(this.loginLink).toBeVisible();
    await expect(this.welcomeLink).not.toBeVisible();
  }
}