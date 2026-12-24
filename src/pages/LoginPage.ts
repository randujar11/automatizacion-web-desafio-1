import type { Locator, Page } from '@playwright/test';
import type { Credentials } from '../data/users';

export class LoginPage {
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    const form = page.locator('#userForm');
    this.userName = form.getByPlaceholder('UserName');
    this.password = form.getByPlaceholder('Password');
    this.loginButton = form.getByRole('button', { name: 'Login', exact: true });
    this.errorMessage = form.locator('#output p');
  }

  async open() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    await this.loginButton.waitFor();
  }

  async login({ userName, password }: Credentials) {
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
