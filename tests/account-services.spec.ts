import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { AccountPage } from '../page-objects/AccountPage';
import { validUser } from '../page-objects/testData';

test.describe('Scenario 5: account services navigation', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(validUser.username, validUser.password);
    await new AccountPage(page).expectLoggedIn();
  });

  test('navigates Open New Account', async ({ page }) => {
    await new AccountPage(page).openOpenNewAccount();
    await expect(page.locator('select[id="type"]')).toBeVisible();
  });

  test('navigates Accounts Overview', async ({ page }) => {
    await new AccountPage(page).openAccountsOverview();
    await expect(page.locator('#accountTable')).toBeVisible();
  });

  test('navigates Transfer Funds', async ({ page }) => {
    await new AccountPage(page).openTransferFunds();
    await expect(page.locator('input[id="amount"]')).toBeVisible();
  });

  test('navigates Bill Pay', async ({ page }) => {
    await new AccountPage(page).openBillPay();
    await expect(page.locator('input[name="payee.name"]')).toBeVisible();
  });

  test('navigates Find Transactions', async ({ page }) => {
    await new AccountPage(page).openFindTransactions();
    await expect(page.locator('#accountId')).toBeVisible();
  });

  test('navigates Update Contact Info', async ({ page }) => {
    await new AccountPage(page).openUpdateContactInfo();
    await expect(page.locator('input[id="customer.firstName"]')).toBeVisible();
  });
});
