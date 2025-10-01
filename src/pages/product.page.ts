import { Page } from '@playwright/test';
import BasePage from './base.page';

export default class ProductPage extends BasePage {
  page: Page;
  productTitle;
  price;
  addToCartBtn;
  constructor(page: Page) {
    super(page);
    this.page = page;
    this.productTitle = this.page.locator('//h1//span');
    this.price = this.page.locator('//div[contains(text(),"₹")]');
    this.addToCartBtn = this.page.locator('//button[text()="Add to cart"]');
  }

  async getProductDetails() {
    await this.waitForLoad();
    const name = (await this.productTitle.first().innerText()).trim();
    const priceText = (await this.price.first().innerText()).replace(/[^0-9]/g, '');
    const price = Number(priceText);
    return { name, price };
  }

  async addToCart() {
    await this.addToCartBtn.first().waitFor({ state: 'visible' });
    await this.addToCartBtn.first().click();
    await this.page.waitForLoadState('networkidle');
  }
}