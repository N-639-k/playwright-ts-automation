import { Page } from '@playwright/test';
import { captureStep } from '../utils/ScreenshotUtil';

export class CheckoutPage {

  constructor(private page: Page) {}

  // -------- LOCATORS --------
  firstName = '#first-name';
  lastName = '#last-name';
  postalCode = '#postal-code';

  continueBtn = '#continue';
  finishBtn = '#finish';
  backHomeBtn = '#back-to-products';

  menuBtn = '#react-burger-menu-btn';
  logoutLink = '#logout_sidebar_link';

  // -------- METHODS --------

  async enterDetails(first: string, last: string, zip: string) {

    await this.page.fill(this.firstName, first);
    await this.page.fill(this.lastName, last);
    await this.page.fill(this.postalCode, zip);

    await captureStep(this.page, '04_Checkout_Details');

    // CLICK CONTINUE (VERY IMPORTANT STEP)
    await this.page.click(this.continueBtn);

    await this.page.waitForTimeout(2000);
  }

  async finishOrder() {

    await captureStep(this.page, '05_Order_Overview');

    await this.page.click(this.finishBtn);

    await this.page.waitForTimeout(2000);
  }

  async backHome() {

    await captureStep(this.page, '06_Order_Completed');

    await this.page.click(this.backHomeBtn);

    await this.page.waitForTimeout(2000);
  }

 async logout() {

  // wait until products page fully loaded
  await this.page.waitForSelector(this.menuBtn, {
    state: 'visible',
    timeout: 10000
  });

  // open hamburger menu
  await this.page.click(this.menuBtn);

  // wait sidebar animation
  await this.page.waitForSelector(this.logoutLink, {
    state: 'visible',
    timeout: 10000
  });

  await captureStep(this.page, '07_Menu_Open');

  // click logout
  await this.page.click(this.logoutLink);

  // confirm redirected to login page
  await this.page.waitForURL('**/');

  await captureStep(this.page, '08_Logged_Out');
}
}