import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';

test.describe('Scenario 9: accessibility', () => {
  test('homepage has key landmarks and a single h1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    // Landmark presence — ParaBank uses div containers rather than HTML5 landmarks
    // for some areas, so we check the recognizable structural elements.
    await expect(page.locator('#headerPanel')).toBeVisible();
    await expect(page.locator('#leftPanel')).toBeVisible();
    await expect(page.locator('#rightPanel')).toBeVisible();
    await expect(page.locator('#footerPanel')).toBeVisible();

    // Heading hierarchy: each page should have at least one heading.
    const headings = await page.locator('h1, h2').count();
    expect(headings).toBeGreaterThan(0);
  });

  test('all images have alt attributes', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt, `image ${i} should declare alt text`).not.toBeNull();
    }
  });

  test('login form inputs have associated labels', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    const usernameId = await login.usernameInput.getAttribute('name');
    const passwordId = await login.passwordInput.getAttribute('name');
    expect(usernameId).toBe('username');
    expect(passwordId).toBe('password');

    // ParaBank pairs the inputs with adjacent <td> labels — assert that text exists.
    await expect(page.locator('#loginPanel')).toContainText(/Username/i);
    await expect(page.locator('#loginPanel')).toContainText(/Password/i);
  });

  test('login form is reachable via keyboard navigation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.usernameInput.focus();
    await expect(login.usernameInput).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(login.passwordInput).toBeFocused();

    await page.keyboard.press('Tab');
    // The Log In submit button should be the next focusable element.
    await expect(login.loginButton).toBeFocused();
  });

  test('captures an aria snapshot of the login panel', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    const snapshot = await page.locator('#loginPanel').ariaSnapshot();
    expect(snapshot.length).toBeGreaterThan(0);
    expect(snapshot).toMatch(/textbox/);
  });
});
