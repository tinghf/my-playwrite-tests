import { Page, Locator, expect } from '@playwright/test';

/**
 * Common authenticated-area concerns: left-nav links, account-services
 * navigation, and shared assertions like "Accounts Overview" landing.
 */
export class AccountPage {
  readonly page: Page;
  readonly welcomeText: Locator;
  readonly logOutLink: Locator;

  // Left nav (Account Services)
  readonly openNewAccountLink: Locator;
  readonly accountsOverviewLink: Locator;
  readonly transferFundsLink: Locator;
  readonly billPayLink: Locator;
  readonly findTransactionsLink: Locator;
  readonly updateContactInfoLink: Locator;
  readonly requestLoanLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeText = page.locator('#leftPanel p.smallText');
    this.logOutLink = page.getByRole('link', { name: 'Log Out' });

    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
    this.accountsOverviewLink = page.getByRole('link', { name: 'Accounts Overview' });
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
    this.billPayLink = page.getByRole('link', { name: 'Bill Pay' });
    this.findTransactionsLink = page.getByRole('link', { name: 'Find Transactions' });
    this.updateContactInfoLink = page.getByRole('link', { name: 'Update Contact Info' });
    this.requestLoanLink = page.getByRole('link', { name: 'Request Loan' });
  }

  async expectLoggedIn() {
    await expect(this.welcomeText).toBeVisible();
    await expect(this.logOutLink).toBeVisible();
  }

  async logOut() {
    await this.logOutLink.click();
  }

  async openAccountsOverview() {
    await this.accountsOverviewLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Accounts Overview');
  }

  async openTransferFunds() {
    await this.transferFundsLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Transfer Funds');
  }

  async openBillPay() {
    await this.billPayLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Bill Payment Service');
  }

  async openOpenNewAccount() {
    await this.openNewAccountLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Open New Account');
  }

  async openFindTransactions() {
    await this.findTransactionsLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Find Transactions');
  }

  async openUpdateContactInfo() {
    await this.updateContactInfoLink.click();
    await expect(this.page.locator('h1.title:visible')).toHaveText('Update Profile');
  }

  /** Returns the first account ID listed in the Accounts Overview table. */
  async getFirstAccountId(): Promise<string> {
    await this.openAccountsOverview();
    const firstAccountCell = this.page.locator('#accountTable tbody tr td a').first();
    const text = await firstAccountCell.innerText();
    return text.trim();
  }
}
