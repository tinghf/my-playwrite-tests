import { Page, Locator, expect } from '@playwright/test';

export class TransferFundsPage {
  readonly page: Page;
  readonly amount: Locator;
  readonly fromAccount: Locator;
  readonly toAccount: Locator;
  readonly transferButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amount = page.locator('input[id="amount"]');
    this.fromAccount = page.locator('select[id="fromAccountId"]');
    this.toAccount = page.locator('select[id="toAccountId"]');
    this.transferButton = page.locator('input[type="submit"][value="Transfer"]');
  }

  async transfer(amount: string) {
    await expect(this.amount).toBeVisible();
    await this.amount.fill(amount);

    // Default selections work for ParaBank — at least 2 accounts must exist.
    const fromOptions = await this.fromAccount.locator('option').allTextContents();
    const toOptions = await this.toAccount.locator('option').allTextContents();

    if (fromOptions.length > 0) {
      await this.fromAccount.selectOption({ index: 0 });
    }
    if (toOptions.length > 1) {
      await this.toAccount.selectOption({ index: 1 });
    } else if (toOptions.length === 1) {
      await this.toAccount.selectOption({ index: 0 });
    }

    await this.transferButton.click();
  }

  async expectSuccess() {
    // After a successful transfer ParaBank shows the #showResult panel with the
    // "Transfer Complete!" heading. Both render simultaneously; assert on the panel
    // (which only appears post-submit) and then on its heading.
    await expect(this.page.locator('#showResult')).toBeVisible();
    await expect(this.page.locator('#showResult h1.title')).toHaveText('Transfer Complete!');
  }
}
