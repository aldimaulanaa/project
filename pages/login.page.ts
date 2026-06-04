import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginSubmitButton: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Angular Material dynamically assigns ID values. 
        // We target standard HTML id attributes using the '#' CSS selector prefix.
        this.usernameInput = page.locator('#mat-input-0');
        this.passwordInput = page.locator('#mat-input-1');

        // Scopes the 'Login' button locator inside the mat-card-actions block to prevent element ambiguity
        this.loginSubmitButton = page.locator('mat-card-actions').getByRole('button', { name: 'Login' });
        this.registerButton = page.getByRole('button', { name: 'Register' });
    }

    /**
     * Performs the user login flow sequence.
     * Elements are dynamically waited for by Playwright automatically before action execution.
     */
    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginSubmitButton.click();
    }
}