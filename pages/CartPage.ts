import { Page, expect } from '@playwright/test';
import { captureStep } from '../utils/ScreenshotUtil';

export class CartPage {

  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private productName = '.inventory_item_name';
  private checkoutBtn = '#checkout';

  async verifyProductPresent() {

    await this.page.waitForSelector(this.productName);

    const productVisible =
      await this.page.locator(this.productName).isVisible();

    expect(productVisible).toBeTruthy();

    await captureStep(this.page, '03_Product_In_Cart');

    await this.page.waitForTimeout(2000);
  }

  async clickCheckout() {

    await this.page.click(this.checkoutBtn);

    await this.page.waitForTimeout(2000);
  }
}