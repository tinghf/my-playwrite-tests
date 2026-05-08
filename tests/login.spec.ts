import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { AccountPage } from '../page-objects/AccountPage';
import { invalidUser, validUser } from '../page-objects/testData';

test.describe('Scenario 3: login functionality', () => {
  test('rejects invalid credentials with error message', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(invalidUser.username, invalidUser.password);

    await login.expectErrorVisible();
    await expect(login.errorMessage).toContainText(/could not be verified|error/i);
  });

  test('accepts valid credentials and shows account info', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);

    await login.goto();
    await login.login(validUser.username, validUser.password);

    await account.expectLoggedIn();
    // After login ParaBank lands on Accounts Overview
    await expect(page.locator('h1.title:visible')).toHaveText('Accounts Overview');
    await expect(page.locator('#accountTable')).toBeVisible();
  });
});
