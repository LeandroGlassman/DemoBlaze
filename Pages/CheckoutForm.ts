import { Page, Locator, expect } from '@playwright/test';

export class CheckoutForm {
  readonly page: Page;
  readonly checkoutName : Locator;
  readonly checkoutCountry : Locator;
  readonly checkoutCity : Locator;
  readonly checkoutCard : Locator;
  readonly checkoutMonth : Locator;
  readonly checkoutYear : Locator;
  readonly purchaseButton : Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutName = page.getByRole('textbox', { name: 'Name:' });
    this.checkoutCountry = page.getByRole('textbox', { name: 'Country:' });
    this.checkoutCity = page.getByRole('textbox', { name: 'City:' });
    this.checkoutCard = page.getByRole('textbox', { name: 'Credit card:' });
    this.checkoutMonth = page.getByRole('textbox', { name: 'Month:' });
    this.checkoutYear = page.getByRole('textbox', { name: 'Year:' });
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
  }

  async goto() {
    await this.page.goto('/example');
  }

  async clickPurchase() {
    await this.purchaseButton.click();
  }
}