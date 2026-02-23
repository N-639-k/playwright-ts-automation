import { Page } from '@playwright/test';
import { captureStep } from '../utils/ScreenshotUtil';

export class HomePage {

  constructor(private page: Page) {}

  async addProductToCart() {

  await this.page.waitForSelector('.title');

  await this.page.click('#add-to-cart-sauce-labs-backpack');

  await captureStep(this.page, '02_Product_Added');

  await this.page.waitForTimeout(2000);
}

  async openCart() {

    await this.page.click('.shopping_cart_link');

    await captureStep(this.page, '03_Open_Cart');
  }

  async logout() {

    await this.page.click('#react-burger-menu-btn');
    await this.page.waitForTimeout(1000);

    await this.page.click('#logout_sidebar_link');

    await captureStep(this.page, '07_Logout');
  }
}