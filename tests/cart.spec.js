const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { users, products } = require('../utils/testData');

test.describe('Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should add a single item to the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart(products.backpack);
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);
  });

  test('should add multiple items to the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart(products.backpack);
    await productsPage.addProductToCart(products.bikeLight);
    await productsPage.addProductToCart(products.boltTShirt);
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(3);
  });

  test('should remove an item from the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart(products.backpack);
    await productsPage.addProductToCart(products.bikeLight);
    await productsPage.goToCart();

    await cartPage.removeItem(products.backpack);

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);
  });

  test('should retain items in cart after returning to shopping', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart(products.backpack);
    await productsPage.goToCart();
    await cartPage.continueShopping();
    await productsPage.goToCart();

    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(1);
  });

  test('should display correct product names in the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addProductToCart(products.backpack);
    await productsPage.goToCart();

    const names = await cartPage.getCartItemNames();
    expect(names).toContain(products.backpack);
  });
});
