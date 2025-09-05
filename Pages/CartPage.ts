import { Page, Locator, expect } from '@playwright/test';
import { CheckoutForm } from './CheckoutForm';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly totalPrice: Locator;
  readonly placeOrderButton: Locator;
  readonly cartTable: Locator;
  readonly cartLink: Locator;
  readonly placeOrderModal: Locator;
  readonly cartItemsSelector: string;
  
  readonly checkoutForm: CheckoutForm;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.locator('.table-responsive table');
    this.cartItems = page.locator('#tbodyid tr:has(td)');
    this.totalPrice = page.locator('#totalp');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: true });
    this.placeOrderModal = page.getByRole('dialog', { name: 'Place order' });
    this.cartItemsSelector = '#tbodyid tr:has(td)';
    
    this.checkoutForm = new CheckoutForm(page);
  }

  async expectItemInCart(itemName: string) {
    await expect(this.getItemLocator(itemName)).toBeVisible();
  }

  async expectCartIsEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async expectCartHasItems() {
    // Try multiple times in case cart is still updating
    for (let i = 0; i < 5; i++) {
      try {
        await this.page.waitForSelector(this.cartItemsSelector, { state: 'visible', timeout: 4000 });
        const itemCount = await this.cartItems.count();
        if (itemCount > 0) {
          expect(itemCount).toBeGreaterThan(0);
          return;
        }
      } catch (error) {
        // If not the last attempt, wait and retry
        if (i < 4) {
          await this.page.waitForTimeout(1000);
          continue;
        }
        // Last attempt failed, throw error
        throw new Error(`Cart items not found after ${i + 1} attempts. Cart may be empty or not loaded properly.`);
      }
    }
  }

  async expectTotalPrice(expectedPrice: string) {
    await expect(this.totalPrice).toHaveText(expectedPrice);
  }

  async expectProductInCart(productName: string) {
    await expect(this.getItemLocator(productName)).toBeVisible();
  }

  async openPlaceOrderModal() {
    await this.placeOrderButton.click();
    await this.placeOrderModal.waitFor({ state: 'visible' });
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  getItemLocator(itemName: string): Locator {
    return this.page.locator(`#tbodyid:has-text("${itemName}")`);
  }

  async getItemDetails(itemName: string): Promise<{ title: string; price: string }> {
    const row = this.getItemLocator(itemName);
    const title = await row.locator('td:nth-child(2)').textContent() || '';
    const price = await row.locator('td:nth-child(3)').textContent() || '';
    return { title, price };
  }
}