import { Page, expect } from '@playwright/test';
import { captureStep } from '../utils/ScreenshotUtil';

export class LoginPage {

  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Locators
  username = '#user-name';
  password = '#password';
  loginBtn = '#login-button';
  productTitle = '.title';

  // Navigate to site
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Login action
  async login(user: string, pass: string) {

    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);

    await captureStep(this.page, '01_Login_Page');

    await this.page.click(this.loginBtn);

    // wait until products page loads
    await expect(this.page.locator(this.productTitle))
      .toHaveText('Products');

    await this.page.waitForTimeout(1500);
  }
}