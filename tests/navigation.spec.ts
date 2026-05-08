import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';

test.describe('ParaBank navigation & homepage', () => {
  test('Scenario 1: homepage loads with HTTP 200', async ({ page }) => {
    const response = await page.goto('/parabank/index.htm');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(/parabank\.parasoft\.com/);
  });

  test('Scenario 2: login form, banner, and key nav sections are visible', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.expectLoginFormVisible();
    await expect(login.banner).toBeVisible();

    // Top navigation menu — Solutions is rendered as a non-link section header (<li>);
    // the rest are real links.
    const topMenu = page.locator('#headerPanel ul.leftmenu');
    await expect(topMenu).toContainText('Solutions');
    await expect(topMenu.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(topMenu.getByRole('link', { name: 'Services' })).toBeVisible();
    await expect(topMenu.getByRole('link', { name: 'Products' })).toBeVisible();
  });
});
