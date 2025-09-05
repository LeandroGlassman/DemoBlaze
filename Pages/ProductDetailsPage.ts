import { Page, Locator, expect } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly productDescription: Locator;
  readonly productImage: Locator;
  readonly addToCartButton: Locator;
  readonly homeLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.locator('.name');
    this.productPrice = page.locator('.price-container');
    this.productDescription = page.locator('#more-information');
    this.productImage = page.locator('.product-content img');
    this.addToCartButton = page.locator('a:has-text("Add to cart")');
    this.homeLink = page.locator('a:has-text("Home")');
  }

  async addToCart() {
    await this.addToCartButton.click();
    // Handle the alert that appears after adding to cart
    this.page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Product added');
      await dialog.accept();
    });
  }

  async getProductTitle(): Promise<string> {
    return await this.productTitle.textContent() || '';
  }

  async getProductPrice(): Promise<string> {
    return await this.productPrice.textContent() || '';
  }

  async goHome() {
    await this.homeLink.click();
  }

  async expectProductDetailsVisible() {
    await expect(this.productTitle).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.addToCartButton).toBeVisible();
  }
}