import type { Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly url = /\/profile$/;
  readonly userName: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    const profile = page.locator('.profile-wrapper');
    this.userName = profile.locator('#userName-value');
    // hay varios botones con id="submit"
    this.logoutButton = profile.getByRole('button', { name: 'Logout' });
  }
}
