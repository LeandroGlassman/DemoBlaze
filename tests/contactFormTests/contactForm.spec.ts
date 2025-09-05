import { test, expect } from '../../Fixtures/base';

test.describe('Contact Form Tests', () => {
    const baseUrl = 'https://www.demoblaze.com';
    const testUser = "123";
    const testPassword = "123";
    const contactEmail = "JohnDoe@example.com";
    const contactName = "John Doe";
    const contactMessage = "Hello, this is a test message.";  

    test('Should send a message successfully', async ({ homePage, contactForm, loginForm }) => {
        await homePage.goto();
        await expect(homePage.loginLink).toBeVisible();
        
        await homePage.goToLogin();
        await loginForm.login(testUser, testPassword);
        await expect(homePage.page.locator('#nameofuser')).toBeVisible();
        
        await contactForm.openModal();
        await contactForm.fillMessageInfo(contactEmail, contactName, contactMessage);
        await contactForm.clickSendMessage();
        
        const alertPromise = homePage.page.waitForEvent('dialog');
        await contactForm.clickSendMessage();
        const dialog = await alertPromise; 
        expect(dialog.message()).toContain('Thanks for the message!!'); 
        await dialog.accept();
    }); 
});