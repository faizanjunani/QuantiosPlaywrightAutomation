const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const LoginLocators = require('../locators/login.locators');

test('Successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('faizan', 'Abcd@1234');

  await expect(page.locator(LoginLocators.welcomeText)).toBeVisible();
});
