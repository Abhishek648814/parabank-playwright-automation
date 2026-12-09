import { test, expect } from '@playwright/test';

test('Verify ParaBank homepage loads successfully', async ({ page }) => {

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await expect(page).toHaveTitle(/ParaBank/);

    await expect(page.getByText('Customer Login')).toBeVisible();

    await expect(page.locator('input[name="username"]')).toBeVisible();

    await expect(page.locator('input[name="password"]')).toBeVisible();

    await expect(
        page.locator('input[type="submit"][value="Log In"]')
    ).toBeVisible();

});