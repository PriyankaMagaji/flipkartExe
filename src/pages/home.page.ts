import { Page } from '@playwright/test';
import BasePage from './base.page';

export default class HomePage extends BasePage {
  constructor(page: Page) { super(page); }

  private closeLoginModal = this.page.locator('button:has-text("✕"), button._2KpZ6l._2doB4z');
  searchBox = this.page.locator('input[title="Search for products, brands and more"], input[name="q"]');

  async goto() {
    await this.page.goto('/');
    await this.waitForLoad();
    if (await this.closeLoginModal.count()) {
      await this.closeLoginModal.first().click().catch(() => {});
    }
  }

  async searchFor(productName: string) {
    await this.searchBox.fill(productName);
    await this.searchBox.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }
}