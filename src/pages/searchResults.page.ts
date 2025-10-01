import { Page, Locator } from '@playwright/test';
import BasePage from './base.page';

export default class SearchResultsPage extends BasePage {
  constructor(page: Page) { super(page); }

  productCards: Locator = this.page.locator('//div[@data-tkid]');

  brandFilter(brand: string) {
    return this.page.locator(`label:has-text("${brand}")`);
  }

  priceMinInput = this.page.locator('//option[@value="Min"]/parent::select');
  priceMaxInput = this.page.locator('//option[@value="Max"]/parent::select');
  priceGoButton = this.page.locator('button:has-text("GO")');

  ratingFilter(rating: number) {
    return this.page.locator(`span:has-text("${rating}★ & above")`);
  }

  async applyBrandFilter(brand: string) {
    const brandLoc = this.brandFilter(brand);
    if (await brandLoc.count()) {
      await brandLoc.first().scrollIntoViewIfNeeded();
      await brandLoc.first().click();
      await this.waitForLoad();
    }
  }

  async applyPriceRange(min?: number, max?: number) {
    if (min) await this.priceMinInput.selectOption({ value: min.toString() });
    if (max) await this.priceMaxInput.selectOption({ value: max.toString() });
    if (await this.priceGoButton.count()) {
      await this.priceGoButton.click();
      await this.waitForLoad();
    }
  }

  async applyRating(rating: number) {
    await this.page.locator('//div[text()="Customer Ratings"]').click();
    await this.page.waitForTimeout(1000); // wait for the filter options to expand
    const r = this.ratingFilter(rating);
    if (await r.count()) {
      await r.first().click();
      await this.waitForLoad();
    }
  }

  async checkAvailability() {
    await this.page.locator('//div[text()="Availability"]').click();
    await this.page.locator('//div[text()="Exclude Out of Stock"]').click();
    await this.waitForLoad();
  }

  async selectFirstProduct() {
    await this.page.waitForSelector('//div[@id="container"]', { timeout: 30000 });
    const card = this.productCards.nth(0);
    await card.scrollIntoViewIfNeeded();
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      card.locator('a').first().click(),
    ]);
    await newPage.waitForLoadState('networkidle');
    // Optionally, you can return newPage if you want to interact with it
    return newPage;
  }
}