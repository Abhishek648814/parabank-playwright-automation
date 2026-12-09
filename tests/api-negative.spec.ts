import { test, expect } from '@playwright/test';

// Test 1: Nonexistent account
test('Verify API response for a nonexistent account', async ({ request }) => {

    const response = await request.get(
        'https://parabank.parasoft.com/parabank/services/bank/accounts/1'
    );

    expect(response.status()).toBe(400);

    const responseBody = await response.text();

    expect(responseBody).toContain('Could not find account #1');

});

// Test 2: Nonexistent customer
test('Verify API response for a nonexistent customer', async ({ request }) => {

    const response = await request.get(
        'https://parabank.parasoft.com/parabank/services/bank/customers/1'
    );

    expect(response.status()).toBe(400);

    const responseBody = await response.text();

    expect(responseBody).toContain('Could not find customer #1');

});
// Test 3: Invalid login credentials
test('Verify API rejects invalid login credentials', async ({ request }) => {

    const response = await request.get(
        'https://parabank.parasoft.com/parabank/services/bank/login/wronguser123/wrongpass123'
    );

    expect(response.status()).toBe(400);

    const responseBody = await response.text();

    expect(responseBody).toContain('Invalid username and/or password');

});