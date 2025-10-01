import { Page } from '@playwright/test';

export default class BasePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async waitForLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.page.locator('body').waitFor({ state: 'visible' });
  }
}