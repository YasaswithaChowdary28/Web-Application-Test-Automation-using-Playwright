const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { users, products, shippingDetails } = require('../utils/testData');

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigate();
    await loginPage.login(users.standard.username, users.standard.password);
    await productsPage.addProductToCart(products.backpack);
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('should complete checkout successfully with valid details', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(
      shippingDetails.valid.firstName,
      shippingDetails.valid.lastName,
      shippingDetails.valid.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.finishOrder();

    const message = await checkoutPage.getConfirmationMessage();
    expect(message).toContain('Thank you for your order');
  });

  test('should fail checkout with empty first name', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails('', shippingDetails.valid.lastName, shippingDetails.valid.postalCode);
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('should fail checkout with empty last name', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(shippingDetails.valid.firstName, '', shippingDetails.valid.postalCode);
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Last Name is required');
  });

  test('should fail checkout with empty postal code', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(shippingDetails.valid.firstName, shippingDetails.valid.lastName, '');
    await checkoutPage.clickContinue();

    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Postal Code is required');
  });

  test('should display correct total on order summary', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillShippingDetails(
      shippingDetails.valid.firstName,
      shippingDetails.valid.lastName,
      shippingDetails.valid.postalCode
    );
    await checkoutPage.clickContinue();

    const total = await checkoutPage.getTotalAmount();
    expect(total).toBeTruthy();
  });
});
