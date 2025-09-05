import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseButton: Locator;
  readonly closeButton: Locator;
  readonly orderModal: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');
    this.purchaseButton = page.locator('button:has-text("Purchase")');
    this.closeButton = page.locator('button:has-text("Close")');
    this.orderModal = page.locator('#orderModal');
    this.successMessage = page.locator('.sweet-alert h2');
  }

  async fillOrderForm(orderData: {
    name: string;
    country: string;
    city: string;
    card: string;
    month: string;
    year: string;
  }) {
    await this.nameInput.fill(orderData.name);
    await this.countryInput.fill(orderData.country);
    await this.cityInput.fill(orderData.city);
    await this.cardInput.fill(orderData.card);
    await this.monthInput.fill(orderData.month);
    await this.yearInput.fill(orderData.year);
  }

  async completePurchase() {
    await this.purchaseButton.click();
  }

  async expectOrderSuccess() {
    await expect(this.successMessage).toContainText('Thank you for your purchase!');
  }

  async closeModal() {
    await this.closeButton.click();
  }
}