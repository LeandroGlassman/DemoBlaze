import { test, expect } from '../../Fixtures/base';

test.describe('Sign Up Tests', () => {
    test('Should sign up new user and login successfully', async ({ homePage, signUpForm, loginForm }) => {
        // Generate a random user with format TestUserDDMMYYHHMMSS
        const user = signUpForm.generateRandomUser();
        
        // Navigate to home page
        await homePage.goto();
        await expect(homePage.loginLink).toBeVisible();
        
        // Handle sign-up alert (basic browser alert)
        homePage.page.on('dialog', async dialog => {
            if (dialog.message().includes('Sign up successful') || dialog.type() === 'alert') {
                await dialog.accept();
            }
        });
        
        // Sign up the new user
        await homePage.goToSignUp();
        await signUpForm.signUp(user.username, user.password);
        
        // Login with the newly created user
        await homePage.goToLogin();
        await loginForm.login(user.username, user.password);

        // Verify that the user is logged in
        await homePage.expectUserLoggedIn();
    });
});