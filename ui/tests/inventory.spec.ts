import { expect, test } from '../fixtures/authenticatedPage';

import { parsePriceToCents } from '../utils/money';

test('product cards display name and price', async ({ inventoryPage }) => {
  const products = await inventoryPage.getProducts();

  expect(products.length).toBeGreaterThan(0);

  for (const product of products) {
    expect(product.name.trim()).not.toEqual('');
    expect(product.price).toMatch(/^\$\d+\.\d{2}$/);
    expect(parsePriceToCents(product.price)).toBeGreaterThan(0);
  }
});

test('sorting by price low-to-high works', async ({ inventoryPage }) => {
  await inventoryPage.sortByPriceLowToHigh();

  const products = await inventoryPage.getProducts();
  const prices = products.map((product) => parsePriceToCents(product.price));
  const sortedPrices = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(sortedPrices);
});

test('sorting by price high-to-low works', async ({ inventoryPage }) => {
  await inventoryPage.sortByPriceHighToLow();

  const products = await inventoryPage.getProducts();
  const prices = products.map((product) => parsePriceToCents(product.price));
  const sortedPrices = [...prices].sort((a, b) => b - a);

  expect(prices).toEqual(sortedPrices);
});
