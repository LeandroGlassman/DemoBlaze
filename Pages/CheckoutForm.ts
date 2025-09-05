import { Page, Locator, expect } from '@playwright/test';

export class CheckoutForm {
  readonly page: Page;
  readonly placeOrderModal: Locator;
  readonly checkoutName : Locator;
  readonly checkoutCountry : Locator;
  readonly checkoutCity : Locator;
  readonly checkoutCard : Locator;
  readonly checkoutMonth : Locator;
  readonly checkoutYear : Locator;
  readonly purchaseButton : Locator;
  readonly closeButton : Locator;

  constructor(page: Page) {
    this.page = page;
    this.placeOrderModal = page.getByRole('dialog', { name: 'Place order' });
    this.checkoutName = page.getByRole('textbox', { name: 'Name:' });
    this.checkoutCountry = page.getByRole('textbox', { name: 'Country:' });
    this.checkoutCity = page.getByRole('textbox', { name: 'City:' });
    this.checkoutCard = page.getByRole('textbox', { name: 'Credit card:' });
    this.checkoutMonth = page.getByRole('textbox', { name: 'Month:' });
    this.checkoutYear = page.getByRole('textbox', { name: 'Year:' });
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.closeButton = this.placeOrderModal.locator('.btn-secondary');
  }

  async waitForModal() {
    await this.placeOrderModal.waitFor({ state: 'visible' });
  }

  async closeModal() {
    await this.closeButton.click();
    await this.placeOrderModal.waitFor({ state: 'hidden' });
  }

  async fillCheckoutInfo(customerInfo: {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
  }) {
    await this.waitForModal();
    await this.checkoutName.fill(customerInfo.name);
    await this.checkoutCountry.fill(customerInfo.country);
    await this.checkoutCity.fill(customerInfo.city);
    await this.checkoutCard.fill(customerInfo.creditCard);
    await this.checkoutMonth.fill(customerInfo.month);
    await this.checkoutYear.fill(customerInfo.year);
  }

  async clickPurchase() {
    await this.purchaseButton.click();
  }

  async completePurchase(customerInfo: {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
  }) {
    await this.fillCheckoutInfo(customerInfo);
    await this.clickPurchase();
  }
}