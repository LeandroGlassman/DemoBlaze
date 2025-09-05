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

  constructor(page: Page) {
    this.page = page;
    this.phonesCategory = page.getByRole('link', { name: 'Phones' });
    this.laptopsCategory = page.getByRole('link', { name: 'Laptops' });
    this.monitorsCategory = page.getByRole('link', { name: 'Monitors' });
    this.productCards = page.locator('.card');
    this.nextButton = page.locator('#next2');
    this.previousButton = page.locator('#prev2');
    this.cartLink = page.getByRole('link', { name: 'Cart' }); 
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.signupLink = page.getByRole('link', { name: 'Sign up' });
    this.contactLink = page.getByRole('link', { name: 'Contact' });
  }

  async goto(url : string) {
    await this.page.goto(url);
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

  async goToContact() {
    await this.contactLink.click();
  }

  async expectProductsVisible() {
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }
}