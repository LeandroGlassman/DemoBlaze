import { Page, Locator, expect } from '@playwright/test';

export class LoginForm {
  readonly page: Page;
  readonly loginModal: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly closeButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginModal = page.getByRole('dialog', { name: 'Log in' });
    this.usernameInput = page.locator('#loginusername');
    this.passwordInput = page.locator('#loginpassword');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.closeButton = this.loginModal.locator('.btn-secondary');
  }

  async waitForModal() {
    await this.loginModal.waitFor({ state: 'visible' });
  }

  async closeModal() {
    await this.closeButton.click();
    await this.loginModal.waitFor({ state: 'hidden' });
  }

  async login(username: string, password: string) {
    await this.waitForModal();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}