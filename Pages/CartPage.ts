import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly deleteButtons: Locator;
  readonly totalPrice: Locator;
  readonly placeOrderButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('#tbodyid tr');
    this.deleteButtons = page.locator('a:has-text("Delete")');
    this.totalPrice = page.locator('#totalp');
    this.placeOrderButton = page.locator('button:has-text("Place Order")');
    this.emptyCartMessage = page.locator('text=Your cart is empty');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async removeItem(itemName: string) {
    const row = this.page.locator(`tr:has-text("${itemName}")`);
    await row.locator('a:has-text("Delete")').click();
  }

  async getTotalPrice(): Promise<string> {
    return await this.totalPrice.textContent() || '';
  }

  async proceedToCheckout() {
    await this.placeOrderButton.click();
  }

  async expectItemInCart(itemName: string) {
    await expect(this.page.locator(`text=${itemName}`)).toBeVisible();
  }

  async expectCartIsEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }
}