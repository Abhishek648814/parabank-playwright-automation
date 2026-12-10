import { test, expect } from '@playwright/test';

test('Verify successful fund transfer through API', async ({ page }) => {

    // Open ParaBank
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // Login to ParaBank
   const username = process.env.PARABANK_USERNAME;
const password = process.env.PARABANK_PASSWORD;

if (!username || !password) {
    throw new Error('ParaBank username or password is missing.');
}

await page.locator('input[name="username"]').fill(username);
await page.locator('input[name="password"]').fill(password);

    await page.locator('input[value="Log In"]').click();

    // Verify successful login
    await expect(
        page.getByRole('heading', { name: 'Accounts Overview' })
    ).toBeVisible();

    console.log('Login successful!');

    // Perform fund transfer through API
    const response = await page.request.post(
        'https://parabank.parasoft.com/parabank/services/bank/transfer',
        {
            params: {
                fromAccountId: 61629,
                toAccountId: 61740,
                amount: 1
            },
            headers: {
                accept: '*/*'
            },
            data: ''
        }
    );

    const responseBody = await response.text();

    console.log('Status:', response.status());
    console.log('Response:', responseBody);

    // Verify API response
    expect(response.status()).toBe(200);

  expect(responseBody).toContain(
    'Successfully transferred $1 from account #61629 to account #61740'
);

    console.log('Fund transfer test passed!');
});
