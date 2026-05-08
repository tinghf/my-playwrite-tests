import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { AccountPage } from '../page-objects/AccountPage';
import { validUser } from '../page-objects/testData';

test.describe('Scenario 8: logout', () => {
  test('logs out and prevents access to authenticated pages', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);

    await login.goto();
    await login.login(validUser.username, validUser.password);
    await account.expectLoggedIn();

    await account.logOut();
    // Lands back on the public homepage with the login form visible.
    await login.expectLoginFormVisible();

    // Attempting to visit a secured page redirects back to the login error page.
    await page.goto('/parabank/overview.htm');
    await expect(page.locator('h1.title:visible')).toContainText(/Error|Please log in/i);
  });
});
