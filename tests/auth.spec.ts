import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/base.page';
import { LoginPage } from '../pages/login.page';

test.describe('User Authentication Flow', () => {
    let basePage: BasePage;
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        basePage = new BasePage(page);
        loginPage = new LoginPage(page);
        await page.goto('/');
    });

    test('Should not login with invalid credentials', async ({ page }) => {
        await basePage.loginButton.click();
        await loginPage.login('InvalidUser123', 'WrongPassword!');

        const errorAlert = page.locator('mat-error');
        await expect(errorAlert).toBeVisible();
    });
});