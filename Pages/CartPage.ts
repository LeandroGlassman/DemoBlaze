import { Page, Locator, expect } from '@playwright/test';
import { CheckoutForm } from './CheckoutForm';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly deleteButtons: Locator;
  readonly totalPrice: Locator;
  readonly placeOrderButton: Locator;
  readonly cartTable: Locator;
  readonly productImages: Locator;
  readonly productTitles: Locator;
  readonly productPrices: Locator;
  
  readonly checkoutForm: CheckoutForm;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.locator('.table-responsive table');
    this.cartItems = page.locator('#tbodyid tr:has(td)');
    this.deleteButtons = page.locator('#tbodyid a:has-text("Delete")');
    this.totalPrice = page.locator('#totalp');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.productImages = page.locator('#tbodyid img');
    this.productTitles = page.locator('#tbodyid td:nth-child(2)');
    this.productPrices = page.locator('#tbodyid td:nth-child(3)');
    
    this.checkoutForm = new CheckoutForm(page);
  }

  async goto() {
    await this.page.goto('/');
    await this.page.locator('a:has-text("Cart")').click();
  }

  async removeItem(itemName: string) {
    const row = this.page.locator(`#tbodyid tr:has-text("${itemName}")`);
    await row.locator('a:has-text("Delete")').click();
  }

  async getTotalPrice(): Promise<string> {
    return await this.totalPrice.textContent() || '';
  }

  async openCheckoutForm() {
    await this.placeOrderButton.click();
    await this.page.locator('#orderModal').waitFor({ state: 'visible' });
  }

  async completeCheckout(orderDetails: {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
  }) {
    await this.openCheckoutForm();
    await this.checkoutForm.checkoutName.fill(orderDetails.name);
    await this.checkoutForm.checkoutCountry.fill(orderDetails.country);
    await this.checkoutForm.checkoutCity.fill(orderDetails.city);
    await this.checkoutForm.checkoutCard.fill(orderDetails.creditCard);
    await this.checkoutForm.checkoutMonth.fill(orderDetails.month);
    await this.checkoutForm.checkoutYear.fill(orderDetails.year);
    await this.checkoutForm.clickPurchase();
  }

  async proceedToCheckout() {
    await this.placeOrderButton.click();
  }

  async expectItemInCart(itemName: string) {
    await expect(this.page.locator(`#tbodyid:has-text("${itemName}")`)).toBeVisible();
  }

  async expectCartIsEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }

  async expectCartHasItems() {
    // Try multiple times in case cart is still updating
    for (let i = 0; i < 5; i++) {
      try {
        await this.page.waitForSelector('#tbodyid tr:has(td)', { state: 'visible', timeout: 4000 });
        const itemCount = await this.cartItems.count();
        if (itemCount > 0) {
          expect(itemCount).toBeGreaterThan(0);
          return; // Success!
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
    await expect(this.page.locator(`#tbodyid:has-text("${productName}")`)).toBeVisible();
  }

  async openPlaceOrderModal() {
    await this.placeOrderButton.click();
    await this.page.getByRole('dialog', { name: 'Place order' }).waitFor({ state: 'visible' });
  }

  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async getItemDetails(itemName: string): Promise<{ title: string; price: string }> {
    const row = this.page.locator(`#tbodyid tr:has-text("${itemName}")`);
    const title = await row.locator('td:nth-child(2)').textContent() || '';
    const price = await row.locator('td:nth-child(3)').textContent() || '';
    return { title, price };
  }
}