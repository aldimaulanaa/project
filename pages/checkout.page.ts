import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly addressLine1: Locator;
    readonly addressLine2: Locator;
    readonly pinCode: Locator;
    readonly state: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.getByPlaceholder('Name');
        this.addressLine1 = page.getByPlaceholder('Address Line 1');
        this.addressLine2 = page.getByPlaceholder('Address Line 2');
        this.pinCode = page.getByPlaceholder('Pincode');
        this.state = page.getByPlaceholder('State');
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    }

    async fillShippingDetails(details: { name: string; addr1: string; addr2: string; pin: string; state: string }) {
        await this.nameInput.fill(details.name);
        await this.addressLine1.fill(details.addr1);
        await this.addressLine2.fill(details.addr2);
        await this.pinCode.fill(details.pin);
        await this.state.fill(details.state);
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}