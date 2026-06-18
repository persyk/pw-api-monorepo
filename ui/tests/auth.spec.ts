import { expect, test } from '@playwright/test';

import { sauceUsers } from '../fixtures/users';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

test('standard user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const user = sauceUsers.standard;

  await loginPage.goto();
  await loginPage.expectLoginPageVisible();
  await loginPage.login(user.username, user.password);

  await expect(page).toHaveURL(/.*\/inventory\.html/);
  await inventoryPage.expectVisible();
});

test('locked out user sees a meaningful login error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const user = sauceUsers.lockedOut;

  await loginPage.goto();
  await loginPage.login(user.username, user.password);

  await loginPage.expectErrorMessageContains('Sorry, this user has been locked out');
});

test('invalid credentials show an error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('not_a_real_sauce_user', 'wrong_password');

  await loginPage.expectErrorMessageContains('Username and password do not match');
});
