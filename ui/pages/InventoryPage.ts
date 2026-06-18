import { expect, type Locator, type Page } from '@playwright/test';

// SauceDemo sort option values as defined by the select element
const SORT_PRICE_LOW_TO_HIGH = 'lohi';
const SORT_PRICE_HIGH_TO_LOW = 'hilo';

export type ProductSummary = {
  name: string;
  price: string;
};

export class InventoryPage {
  readonly page: Page;
  readonly inventoryContainer: Locator;
  readonly productCards: Locator;
  readonly sortSelect: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inventoryContainer = page.getByTestId('inventory-container');
    this.productCards = page.getByTestId('inventory-item');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/inventory\.html/);
    await expect(this.inventoryContainer).toBeVisible();
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProducts(): Promise<ProductSummary[]> {
    const names = await this.productCards.getByTestId('inventory-item-name').allInnerTexts();
    const prices = await this.productCards.getByTestId('inventory-item-price').allInnerTexts();

    return names.map((name, index) => ({ name, price: prices[index] }));
  }

  async getProductPrice(productName: string): Promise<string> {
    return this.productCardByName(productName).getByTestId('inventory-item-price').innerText();
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortSelect.selectOption(SORT_PRICE_LOW_TO_HIGH);
    await expect(this.sortSelect).toHaveValue(SORT_PRICE_LOW_TO_HIGH);
    await expect(this.productCards.first()).toBeVisible();
  }

  async sortByPriceHighToLow(): Promise<void> {
    await this.sortSelect.selectOption(SORT_PRICE_HIGH_TO_LOW);
    await expect(this.sortSelect).toHaveValue(SORT_PRICE_HIGH_TO_LOW);
    await expect(this.productCards.first()).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<void> {
    const productCard = this.productCardByName(productName);

    await productCard.getByRole('button', { name: 'Add to cart' }).click();
  }

  async expectProductAdded(productName: string): Promise<void> {
    await expect(this.productCardByName(productName).getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }

    await expect(this.cartBadge).toHaveText(String(count));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  private productCardByName(productName: string): Locator {
    return this.productCards.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
  }
}
