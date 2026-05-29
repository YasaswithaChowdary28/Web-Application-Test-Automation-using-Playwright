const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { users } = require('../utils/testData');

test.describe('Login', () => {
  test('should log in successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);

    const title = await productsPage.getPageTitle();
    expect(title).toBe('Products');
  });

  test('should fail login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(users.invalid.username, users.invalid.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });

  test('should prevent locked out user from logging in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(users.locked.username, users.locked.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Sorry, this user has been locked out');
  });

  test('should fail login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login('', users.standard.password);

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username is required');
  });

  test('should fail login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(users.standard.username, '');

    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Password is required');
  });
});
