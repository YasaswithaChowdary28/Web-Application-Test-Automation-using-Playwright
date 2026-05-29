class ProductsPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.addToCartButtons = page.locator('[data-test^="add-to-cart"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async searchProduct(productName) {
    const productList = await this.productNames.allTextContents();
    return productList.find(name => name.toLowerCase().includes(productName.toLowerCase()));
  }

  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCart(productName) {
    const productItem = this.page.locator('.inventory_item', { hasText: productName });
    await productItem.locator('[data-test^="add-to-cart"]').click();
  }

  async getCartCount() {
    if (await this.cartBadge.isVisible()) {
      return await this.cartBadge.textContent();
    }
    return '0';
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async getAllProductNames() {
    return await this.productNames.allTextContents();
  }

  async getAllProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }
}

module.exports = { ProductsPage };
