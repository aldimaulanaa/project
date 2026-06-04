import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly cartRows: Locator;
    readonly emptyCartMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        // Selects the "Checkout" button on the shopping cart screen
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        // Locates rows within the shopping cart table for item validation
        this.cartRows = page.locator('table mat-row');
        // Message displayed when no items remain in the cart
        this.emptyCartMessage = page.locator('mat-card-title', { hasText: 'Your shopping cart is empty' });
    }

    /**
     * Increases or decreases item quantities dynamically in the cart table.
     * Avoids fragile indexes by targeting rows matching the unique book title.
     */
    async changeItemQuantity(bookTitle: string, action: 'add' | 'remove') {
        const targetRow = this.cartRows.filter({ hasText: bookTitle });
        const ariaLabelText = action === 'add' ? 'Increment quantity' : 'Decrement quantity';

        // Dynamically wait for the network to idle out after modification to prevent test flakiness
        const cartUpdateResponse = this.page.waitForResponse('**/api/ShoppingCart/**');
        await targetRow.getByRole('button', { name: ariaLabelText }).click();
        await cartUpdateResponse;
    }

    /**
     * Clicks the Checkout button and dynamically waits for the checkout URL route.
     */
    async proceedToCheckout() {
        await this.checkoutButton.click();
        await this.page.waitForURL('**/checkout');
    }
}