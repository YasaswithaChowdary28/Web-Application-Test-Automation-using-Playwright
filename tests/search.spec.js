const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { users, products } = require('../utils/testData');

test.describe('Search & Product Listing', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should display items on products page load', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const count = await productsPage.productItems.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should search for a specific product by name', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const found = await productsPage.searchProduct('Backpack');
    expect(found).toBeTruthy();
  });

  test('should sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortProducts('lohi');
    const prices = await productsPage.getAllProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('should sort products by price high to low', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortProducts('hilo');
    const prices = await productsPage.getAllProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('should sort products by name A to Z', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortProducts('az');
    const names = await productsPage.getAllProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('should add product to cart from listing page', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.addProductToCart(products.backpack);
    const count = await productsPage.getCartCount();
    expect(count).toBe('1');
  });
});
