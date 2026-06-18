import { expect, type Locator, type Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  readonly overviewContainer: Locator;
  readonly overviewItems: Locator;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.errorMessage = page.getByTestId('error');
    this.overviewContainer = page.getByTestId('checkout-summary-container');
    this.overviewItems = page.getByTestId('inventory-item');
    this.itemTotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async expectInformationStepVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/checkout-step-one\.html/);
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }

  async fillFirstName(value: string): Promise<void> {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value: string): Promise<void> {
    await this.lastNameInput.fill(value);
  }

  async fillCustomerInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async expectValidationErrorContains(message: string): Promise<void> {
    await expect(this.errorMessage).toContainText(message);
  }

  async expectOverviewVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/checkout-step-two\.html/);
    await expect(this.overviewContainer).toBeVisible();
  }

  async getOverviewProductPrice(productName: string): Promise<string> {
    return this.overviewItemByName(productName).getByTestId('inventory-item-price').innerText();
  }

  async expectOverviewProductVisible(productName: string): Promise<void> {
    await expect(this.overviewItemByName(productName).getByTestId('inventory-item-name')).toBeVisible();
  }

  async getItemTotalText(): Promise<string> {
    return this.itemTotalLabel.innerText();
  }

  async getTaxText(): Promise<string> {
    return this.taxLabel.innerText();
  }

  async getTotalText(): Promise<string> {
    return this.totalLabel.innerText();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  private overviewItemByName(productName: string): Locator {
    return this.overviewItems.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
  }
}
