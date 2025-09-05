import { test, expect } from '../../Fixtures/base';

test.describe('Sign Up Tests', () => {
    test('Should sign up new user and login successfully', async ({ homePage, signUpForm, loginForm }) => {
        // Generate a random user with format TestUserDDMMYYHHMMSS
        const user = signUpForm.generateRandomUser();
        
        await homePage.goto();
        await expect(homePage.loginLink).toBeVisible();
        
        homePage.page.on('dialog', async dialog => {
            if (dialog.message().includes('Sign up successful') || dialog.type() === 'alert') {
                await dialog.accept();
            }
        });
        
        await homePage.goToSignUp();
        await signUpForm.signUp(user.username, user.password);
        
        await homePage.goToLogin();
        await loginForm.login(user.username, user.password);
        
        await homePage.expectUserLoggedIn();
    });
});