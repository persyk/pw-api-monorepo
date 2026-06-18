import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartList: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartList = page.getByTestId('cart-list');
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/cart\.html/);
    await expect(this.cartList).toBeVisible();
  }

  async getProductPrice(productName: string): Promise<string> {
    return this.cartItemByName(productName).getByTestId('inventory-item-price').innerText();
  }

  async expectProductVisible(productName: string): Promise<void> {
    await expect(this.cartItemByName(productName).getByTestId('inventory-item-name')).toBeVisible();
  }

  async expectProductNotVisible(productName: string): Promise<void> {
    await expect(this.cartItemByName(productName)).toHaveCount(0);
  }

  async removeProduct(productName: string): Promise<void> {
    await this.cartItemByName(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).toHaveCount(0);
      return;
    }

    await expect(this.cartBadge).toHaveText(String(count));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  private cartItemByName(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
  }
}
