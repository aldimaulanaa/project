// pages/base.page.ts
import { Page, Locator } from '@playwright/test';

export class BasePage {
    readonly page: Page;
    readonly searchInput: Locator;
    readonly searchOption: Locator;
    readonly cartBadge: Locator;
    readonly loginButton: Locator;
    readonly userMenuButton: Locator;

    constructor(page: Page) {
        this.page = page; // <-- Changed 'self.page' to 'this.page'
        this.searchInput = page.getByPlaceholder('Search books', { exact: false });
        this.searchOption = page.locator('mat-option');
        this.cartBadge = page.locator('#mat-badge-content-0');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.userMenuButton = page.locator('button[mat-button]').filter({ hasText: /account_circle/ });
    }

    async searchForBook(title: string) {
        await this.searchInput.fill(title);
        await this.searchOption.filter({ hasText: title }).click();
    }

    async goToCart() {
        await this.page.locator('button').filter({ has: this.page.locator('mat-icon:has-text("shopping_cart")') }).click();
        await this.page.waitForURL('**/shopping-cart');
    }
}