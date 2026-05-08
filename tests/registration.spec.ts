import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';
import { AccountPage } from '../page-objects/AccountPage';
import { makeRegistrationData } from '../page-objects/testData';

test.describe('Scenario 4: registration flow', () => {
  test('clicking Register navigates to the registration form', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.registerLink.click();
    await expect(page.locator('h1.title:visible')).toHaveText('Signing up is easy!');
  });

  test('successfully registers a new user with unique username', async ({ page }) => {
    const register = new RegisterPage(page);
    const account = new AccountPage(page);
    const data = makeRegistrationData();

    await register.goto();
    await register.register(data);

    await register.expectSuccess(data.username);
    await account.expectLoggedIn();
  });

  test('rejects registration with an existing username', async ({ page }) => {
    const register = new RegisterPage(page);
    // "john" is the seeded ParaBank account; reusing it should fail.
    const data = { ...makeRegistrationData(), username: 'john' };

    await register.goto();
    await register.register(data);
    await register.expectUsernameTaken();
  });
});
