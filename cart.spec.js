const { test, expect } = require('@playwright/test');

test('User adds one product to an empty cart', async ({ page }) => {

    await page.goto('/');

    // Add product to cart
    await page.getByRole('button', {
        name: 'Add to cart'
    }).click();

    // Verify cart count
    await expect(
        page.getByRole('status')
    ).toHaveText('1');

    // Verify product appears in cart
    await expect(
        page.locator('#cart-items li')
    ).toHaveText('Wireless Mouse');

});
