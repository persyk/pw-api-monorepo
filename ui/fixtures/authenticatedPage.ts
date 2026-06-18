import { test as base } from '@playwright/test';

import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { sauceUsers } from './users';

type AuthenticatedFixtures = {
  inventoryPage: InventoryPage;
};

export const test = base.extend<AuthenticatedFixtures>({
  inventoryPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(sauceUsers.standard.username, sauceUsers.standard.password);
    await inventoryPage.expectVisible();

    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';
