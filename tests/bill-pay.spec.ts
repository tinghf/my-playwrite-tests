import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { AccountPage } from '../page-objects/AccountPage';
import { BillPayPage } from '../page-objects/BillPayPage';
import { payeeData, validUser } from '../page-objects/testData';

test.describe('Scenario 7: bill pay', () => {
  test('submits a bill payment and shows confirmation', async ({ page }) => {
    const login = new LoginPage(page);
    const account = new AccountPage(page);
    const billPay = new BillPayPage(page);

    await login.goto();
    await login.login(validUser.username, validUser.password);
    await account.expectLoggedIn();

    await account.openBillPay();
    await billPay.payBill(payeeData);
    await billPay.expectSuccess();
  });
});
