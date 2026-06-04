import { Page, Locator } from '@playwright/test';

export class BookDetailsPage {
    readonly page: Page;
    readonly addToCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
    }

    async addCurrentBookToCart() {
        // Dynamic wait for API response or cart animation ensures stability over sleep()
        const cartResponse = this.page.waitForResponse('**/api/ShoppingCart/AddBookWithCart/**');
        await this.addToCartButton.click();
        await cartResponse;
    }
}