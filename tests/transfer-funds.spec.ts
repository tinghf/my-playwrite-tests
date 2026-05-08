import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { AccountPage } from '../page-objects/AccountPage';
import { TransferFundsPage } from '../page-objects/TransferFundsPage';
import { transferAmount, validUser } from '../page-objects/testData';

test.describe('Scenario 6: transfer funds', () => {
  test('transfers funds between accounts and shows confirmation', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);
    const transfer = new TransferFundsPage(page);

    await login.goto();
    await login.login(validUser.username, validUser.password);
    await account.expectLoggedIn();

    await account.openTransferFunds();
    await transfer.transfer(transferAmount);
    await transfer.expectSuccess();
    await expect(page.locator('#showResult')).toContainText(`$${transferAmount}`);
  });
});
