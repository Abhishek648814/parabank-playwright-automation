import { test, expect } from '@playwright/test';

test('Verify successful customer login', async ({ page }) => {

    const username = process.env.PARABANK_USERNAME;
    const password = process.env.PARABANK_PASSWORD;

    if (!username || !password) {
        throw new Error('ParaBank credentials are missing.');
    }

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await page.locator('input[name="username"]').fill(username);
    await page.locator('input[name="password"]').fill(password);

    await page.locator('input[value="Log In"]').click();

    await expect(
        page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

    console.log('Customer login successful!');
});