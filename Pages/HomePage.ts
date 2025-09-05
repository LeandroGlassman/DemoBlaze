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

  constructor(page: Page) {
    this.page = page;
    this.phonesCategory = page.locator('a:has-text("Phones")');
    this.laptopsCategory = page.locator('a:has-text("Laptops")');
    this.monitorsCategory = page.locator('a:has-text("Monitors")');
    this.productCards = page.locator('.card');
    this.nextButton = page.locator('#next2');
    this.previousButton = page.locator('#prev2');
    this.cartLink = page.locator('a:has-text("Cart")');
    this.loginLink = page.locator('a:has-text("Log in")');
    this.signupLink = page.locator('a:has-text("Sign up")');
  }

  async goto() {
    await this.page.goto('/');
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
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async goToLogin() {
    await this.loginLink.click();
  }

  async expectProductsVisible() {
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }
}