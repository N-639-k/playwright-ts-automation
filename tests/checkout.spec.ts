import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import user from '../test-data/user.json';

test('Complete SauceDemo Order Flow', async ({ page }) => {

  const login = new LoginPage(page);
  const home = new HomePage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // LOGIN
  await login.goto();
  await login.login(user.username, user.password);

  // ADD PRODUCT
  await home.addProductToCart();
  await home.openCart();

  // CART
  await cart.verifyProductPresent();
  await cart.clickCheckout();

  // CHECKOUT DETAILS + CONTINUE
  await checkout.enterDetails(
    user.firstName,
    user.lastName,
    user.zipCode
  );

  // FINISH ORDER
  await checkout.finishOrder();

  // ASSERT SUCCESS
  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

  // BACK HOME
  await checkout.backHome();

  // LOGOUT
  await checkout.logout();
});