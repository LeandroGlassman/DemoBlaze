import { test, expect } from '../../Fixtures/base';

test.describe('Purchase Flow Tests', () => {
    const testUser = "123";
    const testPassword = "123";
    const customerInfo = {
        name: "John Doe",
        country: "USA",
        city: "New York",
        creditCard: "4532015112830366",
        month: "12",
        year: "2025"
    };

    test('Should complete full purchase successfully', async ({ homePage, cartPage, checkoutForm, loginForm }) => {
        // Navigate to home page
        await homePage.goto();
        await expect(homePage.loginLink).toBeVisible();
        
        // Login with valid credentials
        await homePage.goToLogin();
        await loginForm.login(testUser, testPassword);
        await homePage.expectUserLoggedIn();
        
        // Handle "Add to cart" alert (basic browser alert)
        homePage.page.on('dialog', async dialog => {
            if (dialog.message().includes('Product added') || dialog.type() === 'alert') {
                await dialog.accept();
            }
        });
        
        // Add product to cart and wait for alert
        const alertPromise = homePage.page.waitForEvent('dialog');
        await homePage.addFirstProductToCart();
        await alertPromise; // Wait for alert to be handled
        
        // Wait for cart to update before checking
        await homePage.page.waitForTimeout(2000);
        
        // Navigate to cart and verify product
        await homePage.goToCart();
        await cartPage.expectCartHasItems();
        
        // Open place order modal
        await cartPage.openPlaceOrderModal();
        
        // Complete purchase and handle sweetAlert
        await checkoutForm.completePurchase(customerInfo);
        
        // Wait for purchase confirmation (sweetAlert)
        await expect(homePage.page.locator('.sweet-alert')).toBeVisible();
        await homePage.page.locator('.sweet-alert .confirm').click();
    });
});