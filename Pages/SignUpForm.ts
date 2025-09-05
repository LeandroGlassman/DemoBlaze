import { Page, Locator, expect } from '@playwright/test';

export class SignUpForm {
  readonly page: Page;
  readonly signUpModal: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;
  readonly closeButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpModal = page.getByRole('dialog', { name: 'Sign up' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username:' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password:' });
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    this.closeButton = this.signUpModal.locator('.btn-secondary');
  }

  async waitForModal() {
    await this.signUpModal.waitFor({ state: 'visible' });
  }

  async closeModal() {
    await this.closeButton.click();
    await this.signUpModal.waitFor({ state: 'hidden' });
  }

  async signUp(username: string, password: string) {
    await this.waitForModal();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signUpButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  // Generate a random user using TestUserDDMMYYYYHHMMSS format
  generateRandomUser(): { username: string; password: string } {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();
    const hour = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
    const second = now.getSeconds().toString().padStart(2, '0');
    
    const username = `TestUser${day}${month}${year}${hour}${minute}${second}`;
    return { 
      username, 
      password: '123' 
    };
  }
}