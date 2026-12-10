import { test, expect } from '@playwright/test';

test('Reject zero-amount transfer between the same account', async ({ page }) => {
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

    await page.goto('https://parabank.parasoft.com/parabank/transfer.htm');

    await page.locator('#amount').fill('0');
    await page.locator('#fromAccountId').selectOption('61629');
    await page.locator('#toAccountId').selectOption('61629');

    console.log('From:', await page.locator('#fromAccountId').inputValue());
    console.log('To:', await page.locator('#toAccountId').inputValue());

    await page.locator('input[type="submit"][value="Transfer"]').click();

    await page.waitForTimeout(2000);

console.log('Current URL:', page.url());
console.log('Page heading:', await page.locator('body').innerText());

console.log('Current URL:', page.url()); 
console.log('Page heading:', await page.locator('body').innerText());

    const pageText = await page.locator('body').innerText();

console.log('Transfer result:', pageText);

expect(pageText).not.toMatch(/Transfer Complete/i);
});
