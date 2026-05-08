import { Page, Locator, expect } from '@playwright/test';

export interface RegistrationData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class RegisterPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zipCode: Locator;
  readonly phone: Locator;
  readonly ssn: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly registerButton: Locator;
  readonly usernameError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.locator('input[id="customer.firstName"]');
    this.lastName = page.locator('input[id="customer.lastName"]');
    this.address = page.locator('input[id="customer.address.street"]');
    this.city = page.locator('input[id="customer.address.city"]');
    this.state = page.locator('input[id="customer.address.state"]');
    this.zipCode = page.locator('input[id="customer.address.zipCode"]');
    this.phone = page.locator('input[id="customer.phoneNumber"]');
    this.ssn = page.locator('input[id="customer.ssn"]');
    this.username = page.locator('input[id="customer.username"]');
    this.password = page.locator('input[id="customer.password"]');
    this.confirmPassword = page.locator('input[id="repeatedPassword"]');
    this.registerButton = page.locator('input[type="submit"][value="Register"]');
    this.usernameError = page.locator('#customer\\.username\\.errors');
  }

  async goto() {
    await this.page.goto('/parabank/register.htm');
  }

  async fillForm(data: RegistrationData) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.address.fill(data.address);
    await this.city.fill(data.city);
    await this.state.fill(data.state);
    await this.zipCode.fill(data.zipCode);
    await this.phone.fill(data.phone);
    await this.ssn.fill(data.ssn);
    await this.username.fill(data.username);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.password);
  }

  async submit() {
    await this.registerButton.click();
  }

  async register(data: RegistrationData) {
    await this.fillForm(data);
    await this.submit();
  }

  async expectSuccess(username: string) {
    // ParaBank's success markup varies — accept either the explicit confirmation
    // text or a Welcome banner addressed to the new user.
    await expect(this.page.locator('#rightPanel')).toContainText(
      new RegExp(`(created successfully|Welcome ${username})`),
    );
  }

  async expectUsernameTaken() {
    await expect(this.usernameError).toBeVisible();
    await expect(this.usernameError).toContainText('This username already exists');
  }
}
