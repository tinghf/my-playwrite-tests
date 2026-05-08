import { Page, Locator, expect } from '@playwright/test';

export interface PayeeData {
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  account: string;
  amount: string;
}

export class BillPayPage {
  readonly page: Page;
  readonly payeeName: Locator;
  readonly payeeAddress: Locator;
  readonly payeeCity: Locator;
  readonly payeeState: Locator;
  readonly payeeZip: Locator;
  readonly payeePhone: Locator;
  readonly payeeAccount: Locator;
  readonly verifyAccount: Locator;
  readonly amount: Locator;
  readonly fromAccount: Locator;
  readonly sendPaymentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.payeeName = page.locator('input[name="payee.name"]');
    this.payeeAddress = page.locator('input[name="payee.address.street"]');
    this.payeeCity = page.locator('input[name="payee.address.city"]');
    this.payeeState = page.locator('input[name="payee.address.state"]');
    this.payeeZip = page.locator('input[name="payee.address.zipCode"]');
    this.payeePhone = page.locator('input[name="payee.phoneNumber"]');
    this.payeeAccount = page.locator('input[name="payee.accountNumber"]');
    this.verifyAccount = page.locator('input[name="verifyAccount"]');
    this.amount = page.locator('input[name="amount"]');
    this.fromAccount = page.locator('select[name="fromAccountId"]');
    this.sendPaymentButton = page.locator('input[type="submit"][value="Send Payment"]');
  }

  async payBill(payee: PayeeData) {
    await this.payeeName.fill(payee.name);
    await this.payeeAddress.fill(payee.address);
    await this.payeeCity.fill(payee.city);
    await this.payeeState.fill(payee.state);
    await this.payeeZip.fill(payee.zipCode);
    await this.payeePhone.fill(payee.phone);
    await this.payeeAccount.fill(payee.account);
    await this.verifyAccount.fill(payee.account);
    await this.amount.fill(payee.amount);
    await this.sendPaymentButton.click();
  }

  async expectSuccess() {
    // ParaBank renders billpayResult as the visible section after submission.
    await expect(this.page.locator('#billpayResult')).toBeVisible();
    await expect(this.page.locator('#billpayResult h1.title')).toHaveText('Bill Payment Complete');
  }
}
