import { Page, Locator, expect } from '@playwright/test';

export class ContactForm {
  readonly page: Page;
  readonly contactLink: Locator;
  readonly contactModal: Locator;
  readonly contactEmail: Locator;
  readonly contactName: Locator;
  readonly contactMessage: Locator;
  readonly sendMessageButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.contactLink = page.getByRole('link', { name: 'Contact' });
    this.contactModal = page.getByRole('dialog', { name: 'New message' });
    this.contactEmail = page.locator('#recipient-email');
    this.contactName = page.locator('#recipient-name');
    this.contactMessage = page.locator('#message-text');
    this.sendMessageButton = page.getByRole('button', { name: 'Send message' });
    this.closeButton = this.contactModal.locator('.btn-secondary');
  }

  async openModal() {
    await this.contactLink.click();
    await this.contactModal.waitFor({ state: 'visible' });
  }

  async closeModal() {
    await this.closeButton.click();
    await this.contactModal.waitFor({ state: 'hidden' });
  }

  async fillMessageInfo(contactEmail: string, contactName: string, contactMessage: string) {
    await this.contactEmail.fill(contactEmail);
    await this.contactName.fill(contactName);
    await this.contactMessage.fill(contactMessage);
  }

  async clickSendMessage() {
    await this.sendMessageButton.click();
  }

//   async sendMessage(contactEmail: string, contactName: string, contactMessage: string) {
//     await this.openModal();
//     await this.fillMessageInfo(contactEmail, contactName, contactMessage);
//     await this.clickSendMessage();
//   }
}