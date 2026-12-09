import { test, expect } from '@playwright/test';

test('Verify login fails with invalid credentials', async ({ page }) => {

    test.setTimeout(60000);

    // Open ParaBank
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // Enter incorrect username
    await page.locator('input[name="username"]').fill('wronguser123');

    // Enter incorrect password
    await page.locator('input[name="password"]').fill('wrongpass123');

    // Click Login
    await page.locator('input[type="submit"][value="Log In"]').click();

    // Verify error message
    await expect(
        page.getByText('The username and password could not be verified.')
    ).toBeVisible();
    // Verify user cannot access Accounts Overview
await expect(
    page.getByRole('heading', { name: 'Accounts Overview' })
).not.toBeVisible();

});