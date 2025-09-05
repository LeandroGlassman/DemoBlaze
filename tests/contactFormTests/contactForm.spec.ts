import { test, expect } from '../../Fixtures/base';

test.describe('Contact Form Tests', () => {
    const testUser = "123";
    const testPassword = "123";
    const contactEmail = "JohnDoe@example.com";
    const contactName = "John Doe";
    const contactMessage = "Hello, this is a test message.";  

    test('Should send a message successfully', async ({ homePage, contactForm, loginForm }) => {
        // Navigate to home page
        await homePage.goto();
        await expect(homePage.loginLink).toBeVisible();
        
        // Login with valid credentials
        await homePage.goToLogin();
        await loginForm.login(testUser, testPassword);
        await homePage.expectUserLoggedIn();
        
        // Open contact form modal and fill details
        await contactForm.openModal();
        await contactForm.fillMessageInfo(contactEmail, contactName, contactMessage);
        
        // Handle alert and verify message
        homePage.page.on('dialog', async dialog => {
            expect(dialog.message()).toContain('Thanks for the message!!');
            await dialog.accept();
        });
        
        // Send the message
        await contactForm.clickSendMessage();
    }); 
});