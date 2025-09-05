import { Page, Locator, expect } from '@playwright/test';

export class ContactForm {
  readonly page: Page;
  readonly contactEmail: Locator;
  readonly contactName: Locator;
  readonly contactMessage: Locator;
  readonly sendMessageButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.contactEmail = page.locator('#loginusername');
    this.contactName = page.locator('#loginpassword');
    this.contactMessage = page.getByRole('textbox', { name: 'Message' });
    this.sendMessageButton = page.getByRole('button', { name: 'Send message' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async fillMessageInfo(contactEmail: string, contactName: string, contactMessage: string) {
    await this.contactEmail.fill(contactEmail);
    await this.contactName.fill(contactName);
    await this.contactMessage.fill(contactMessage);
  }

  async clickSendMessage() {
    await this.sendMessageButton.click();
  }
}