import { test, expect } from '@playwright/test';
test('Register customer and verify positive API login', async ({ page, request }) => {
    test.setTimeout(60000);

    await page.goto('https://parabank.parasoft.com/parabank/register.htm');

    // Generate a unique username for every test run
    const username = `abhi${Date.now()}`;

    // Enter customer details
    await page.locator('input[name="customer.firstName"]').fill('Abhishek');

    await page.locator('input[name="customer.lastName"]').fill('Rathod');

    await page.locator('input[name="customer.address.street"]').fill('MG Road');

    await page.locator('input[name="customer.address.city"]').fill('Bangalore');

    await page.locator('input[name="customer.address.state"]').fill('Karnataka');

    await page.locator('input[name="customer.address.zipCode"]').fill('560001');

    await page.locator('input[name="customer.phoneNumber"]').fill('9876543210');

    await page.locator('input[name="customer.ssn"]').fill('123456789');

    // Enter login details
    await page.locator('input[name="customer.username"]').fill(username);

    await page.locator('input[name="customer.password"]').fill('Test@12345');

    await page.locator('input[name="repeatedPassword"]').fill('Test@12345');

    // Submit registration
    await page.locator('input[type="submit"][value="Register"]').click();

    // Verify successful registration
    await expect(
        page.getByText('Your account was created successfully. You are now logged in.')
    ).toBeVisible();
    // Navigate to Accounts Overview
// Test API login using the newly registered customer
const response = await request.get(
    `https://parabank.parasoft.com/parabank/services/bank/login/${username}/Test@12345`
);

// Verify successful API response
expect(response.status()).toBe(200);

// Verify response format
expect(response.headers()['content-type']).toContain('application/xml');

// Read response as text
const responseBody = await response.text();

// Verify customer details in XML
expect(responseBody).toContain('<firstName>Abhishek</firstName>');
expect(responseBody).toContain('<lastName>Rathod</lastName>');
expect(responseBody).toContain('<city>Bangalore</city>');

console.log('Positive API login test passed!');
});