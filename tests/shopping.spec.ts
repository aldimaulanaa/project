import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/base.page';
import { LoginPage } from '../pages/login.page';
import { BookDetailsPage } from '../pages/book-details.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

test.describe('E-Commerce Core User Journey', () => {
    let basePage: BasePage;
    let loginPage: LoginPage;
    let bookDetailsPage: BookDetailsPage;
    let cartPage: CartPage;
    let checkoutPage: CheckoutPage;

    test.beforeEach(async ({ page }) => {
        // Initialize Page Objects
        basePage = new BasePage(page);
        loginPage = new LoginPage(page);
        bookDetailsPage = new BookDetailsPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        // Navigate to the app and sign in with a valid account
        await page.goto('/');
        await basePage.loginButton.click();
        await loginPage.login('testUserE2E', 'Password123!');

        // Assert login was successful before proceeding to the test steps
        await expect(basePage.userMenuButton).toBeVisible();
    });

    test('Search, Add to Cart, and complete Checkout seamlessly', async ({ page }) => {
        const targetBook = 'HP2'; // Target book: Harry Potter and the Chamber of Secrets

        // 1. Product Search & Navigation
        await basePage.searchForBook(targetBook);

        // 2. Shopping Cart Management
        await bookDetailsPage.addCurrentBookToCart();
        await expect(basePage.cartBadge).toHaveText('1'); // Dynamic assertion on UI updates

        // 3. Navigate to Cart and Proceed
        await basePage.goToCart();
        await cartPage.proceedToCheckout();

        // 4. Fill Checkout Shipping Details
        await checkoutPage.fillShippingDetails({
            name: 'John Doe',
            addr1: '123 Test Street',
            addr2: 'Suite 4B',
            pin: '100001',
            state: 'New York'
        });

        // 5. Place Order & Validate API/URL Redirection
        const orderResponse = page.waitForResponse('**/api/CheckOut/**');
        await checkoutPage.placeOrder();
        await orderResponse; // Prevents race conditions instead of using hardcoded sleep()

        // Final Assertions
        await expect(page).toHaveURL(/.*myorders/);
        const successSnackBar = page.locator('snack-bar-container');
        await expect(successSnackBar).toBeVisible();
    });
});