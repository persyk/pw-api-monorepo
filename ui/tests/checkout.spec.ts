import { expect, test } from '../fixtures/authenticatedPage';

import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { testProducts } from '../fixtures/products';
import { parsePriceToCents } from '../utils/money';

const { backpack } = testProducts;

async function navigateToCheckoutStep(
  inventoryPage: InventoryPage,
  cartPage: CartPage,
  checkoutPage: CheckoutPage,
): Promise<void> {
  await inventoryPage.addProductToCart(backpack);
  await inventoryPage.openCart();
  await cartPage.expectVisible();
  await cartPage.checkout();
  await checkoutPage.expectInformationStepVisible();
}

test('user can complete checkout successfully with valid customer information', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await navigateToCheckoutStep(inventoryPage, cartPage, checkoutPage);
  await checkoutPage.fillCustomerInformation('Sam', 'Buyer', '60606');
  await checkoutPage.continue();
  await checkoutPage.expectOverviewVisible();
  await checkoutPage.expectOverviewProductVisible(backpack);
  await checkoutPage.finishCheckout();

  await checkoutPage.expectOrderComplete();
});

test('required checkout fields show validation errors', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await navigateToCheckoutStep(inventoryPage, cartPage, checkoutPage);

  await checkoutPage.continue();
  await checkoutPage.expectValidationErrorContains('First Name is required');

  await checkoutPage.fillFirstName('Sam');
  await checkoutPage.continue();
  await checkoutPage.expectValidationErrorContains('Last Name is required');

  await checkoutPage.fillLastName('Buyer');
  await checkoutPage.continue();
  await checkoutPage.expectValidationErrorContains('Postal Code is required');
});

test('product price remains consistent between inventory, cart, and checkout overview', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  const inventoryPrice = await inventoryPage.getProductPrice(backpack);

  await inventoryPage.addProductToCart(backpack);
  await inventoryPage.openCart();
  await cartPage.expectVisible();

  const cartPrice = await cartPage.getProductPrice(backpack);

  await cartPage.checkout();
  await checkoutPage.expectInformationStepVisible();
  await checkoutPage.fillCustomerInformation('Sam', 'Buyer', '60606');
  await checkoutPage.continue();
  await checkoutPage.expectOverviewVisible();

  const overviewPrice = await checkoutPage.getOverviewProductPrice(backpack);

  expect(parsePriceToCents(cartPrice)).toEqual(parsePriceToCents(inventoryPrice));
  expect(parsePriceToCents(overviewPrice)).toEqual(parsePriceToCents(inventoryPrice));
});

test('checkout total is calculated from item total and tax', async ({ page, inventoryPage }) => {
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await navigateToCheckoutStep(inventoryPage, cartPage, checkoutPage);
  await checkoutPage.fillCustomerInformation('Sam', 'Buyer', '60606');
  await checkoutPage.continue();
  await checkoutPage.expectOverviewVisible();

  const itemTotalCents = parsePriceToCents(await checkoutPage.getItemTotalText());
  const taxCents = parsePriceToCents(await checkoutPage.getTaxText());
  const totalCents = parsePriceToCents(await checkoutPage.getTotalText());

  expect(totalCents).toBe(itemTotalCents + taxCents);
});
