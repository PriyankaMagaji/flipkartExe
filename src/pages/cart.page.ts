import { Page } from '@playwright/test';
import BasePage from './base.page';

export default class CartPage extends BasePage {
  constructor(page: Page) { super(page); }

  cartProductName = this.page.locator('//div//a[contains(text(),"Apple ")]');
  cartProductPrice = this.page.locator('//span[contains(text(),"₹")]');
  placeOrderBtn = this.page.locator('//button//span[text()="Place Order"]');

  async getCartDetails() {
    await this.waitForLoad();
    const name = (await this.cartProductName.first().innerText().catch(()=> '')).trim();
    const priceText = (await this.cartProductPrice.first().innerText().catch(()=> '')).replace(/[^0-9]/g, '');
    const price = priceText ? Number(priceText) : undefined;
    return { name, price };
  }

  async clickPlaceOrder() {
    await this.placeOrderBtn.first().waitFor({ state: 'visible', timeout: 15000 });
    await this.placeOrderBtn.first().click();
    await this.page.waitForLoadState('networkidle');
  }
}