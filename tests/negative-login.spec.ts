import { test } from '@playwright/test';

test('Inspect ParaBank response to invalid login', async ({ page }) => {

    test.setTimeout(60000);

    const invalidUsername = `invalid_user_${Date.now()}`;
    const invalidPassword = `WrongPassword_${Date.now()}!`;

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await page.locator('input[name="username"]').fill(invalidUsername);
    await page.locator('input[name="password"]').fill(invalidPassword);

    const responsePromise = page.waitForResponse(response =>
        response.url().includes('/login.htm') &&
        response.request().method() === 'POST'
    );

    await page.locator('input[type="submit"][value="Log In"]').click();

    const response = await responsePromise;

    await page.waitForLoadState('domcontentloaded');

    console.log('Response status:', response.status());
    console.log('Final URL:', page.url());
    console.log('Page heading:', await page.locator('h1').allInnerTexts());
    console.log('Page text:', (await page.locator('body').innerText()).slice(0, 1500));
});
