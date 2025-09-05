import { test, expect } from '../../Fixtures/base';

test.describe('Contact Form Tests', () => {
    const baseUrl = 'https://www.demoblaze.com/';
    const testUser = "123";
    const testPassword = "123";
    const contactEmail = "JohnDoe@example.com";
    const contactName = "John Doe";
    const contactMessage = "Hello, this is a test message.";  

    test('Should send a message successfully', async ({ homePage, contactForm, loginForm }) => {
        test.step('Navigate to the home page', async () => {
            await homePage.goto(baseUrl);
        });
        test.step('login using valid credentials', async () => {
            await loginForm.login(testUser, testPassword);
        });
        test.step('Open contact form', async () => {
            await homePage.goToContact();
        });
        test.step('Fill contact form', async () => {
            await contactForm.fillMessageInfo(contactEmail, contactName, contactMessage);
        });
        test.step('submit the contact form and accept the alert', async () => {
            const alertPromise = homePage.page.waitForEvent('dialog');
            await contactForm.clickSendMessage();
            const dialog = await alertPromise; 
            expect(dialog.message()).toContain('Thanks for the message!!'); 
            await dialog.accept();
        });
    }); 
});