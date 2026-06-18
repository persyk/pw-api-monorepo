import { expect, test } from '../fixtures/authenticatedPage';

import { CartPage } from '../pages/CartPage';
import { testProducts } from '../fixtures/products';

const { backpack } = testProducts;

test('user can add one product to the cart', async ({ inventoryPage }) => {
  await inventoryPage.addProductToCart(backpack);

  await inventoryPage.expectProductAdded(backpack);
});

test('cart badge updates after adding a product', async ({ inventoryPage }) => {
  await inventoryPage.addProductToCart(backpack);

  await inventoryPage.expectCartBadgeCount(1);
});

test('user can remove product from cart', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);

  await inventoryPage.addProductToCart(backpack);
  await inventoryPage.openCart();
  await cartPage.expectVisible();
  await cartPage.removeProduct(backpack);

  await cartPage.expectProductNotVisible(backpack);
});

test('cart badge updates after removing a product', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);

  await inventoryPage.addProductToCart(backpack);
  await inventoryPage.openCart();
  await cartPage.expectVisible();
  await cartPage.expectCartBadgeCount(1);
  await cartPage.removeProduct(backpack);

  await cartPage.expectCartBadgeCount(0);
});

test('product added from inventory is visible in cart', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);

  await inventoryPage.addProductToCart(backpack);
  await inventoryPage.openCart();

  await cartPage.expectVisible();
  await cartPage.expectProductVisible(backpack);
});
