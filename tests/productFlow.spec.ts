import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import HomePage from '../src/pages/home.page';
import SearchResultsPage from '../src/pages/searchResults.page';
import ProductPage from '../src/pages/product.page';
import CartPage from '../src/pages/cart.page';
import CheckoutPage from '../src/pages/checkout.page';
import OrdersPage from '../src/pages/orders.page';

dotenv.config();

const fixturePath = path.join(__dirname, '..', 'fixtures', 'product.json');
const fixtures = JSON.parse(fs.readFileSync(fixturePath, 'utf-8'));

test.describe('Flipkart product flow', () => {
  for (const data of fixtures.products) {
    test(`Search ${data.searchText} and attempt order`, async ({ page }) => {
      const home = new HomePage(page);
      const results = new SearchResultsPage(page);
      let newPage = page;
      await home.goto();
      await home.searchFor(data.searchText);
      if (data.brand) await results.applyBrandFilter(data.brand);
      if (data.minPrice || data.maxPrice) await results.applyPriceRange(data.minPrice, data.maxPrice);
      if (data.minRating) await results.applyRating(data.minRating);
      await results.checkAvailability();
      const maybeNewPage = await results.selectFirstProduct();
      if (maybeNewPage) newPage = maybeNewPage;

      const product = new ProductPage(newPage);
      const cart = new CartPage(newPage);
      const checkout = new CheckoutPage(newPage);
      const orders = new OrdersPage(newPage);

      const prodDetails = await product.getProductDetails();
      expect(prodDetails.name.toLowerCase()).toContain(data.searchText.split(' ')[0].toLowerCase());
      expect(prodDetails.price).toBeGreaterThan(0);

      await product.addToCart();
      const cartDetails = await cart.getCartDetails();
      expect(cartDetails.name.toLowerCase()).toContain(prodDetails.name.split(' ')[0].toLowerCase());
      expect(cartDetails.price).toBeDefined();

      await cart.clickPlaceOrder();
      await checkout.enterEmail();
      await checkout.selectSavedAddress(0).catch(()=>{});
      await checkout.continueToPayment().catch(()=>{});
      await checkout.attemptInvalidCardPayment().catch(()=>{});
      const failed = await checkout.waitForPaymentFailure();
      expect(failed).toBeTruthy();

      await orders.gotoOrders();
      const foundFailed = await orders.validateFailedOrderPresent();
      expect(foundFailed).toBeTruthy();
    });
  }
});