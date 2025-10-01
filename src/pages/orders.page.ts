import { Page } from '@playwright/test';
import BasePage from './base.page';

export default class OrdersPage extends BasePage {
  constructor(page: Page) { super(page); }

  failedStatusTag = this.page.locator('text=Failed, text=Payment failed, text=Failed payment');

  async gotoOrders() {
    await this.page.goto('/account/orders');
    await this.waitForLoad();
  }

  async validateFailedOrderPresent() {
    await this.page.waitForTimeout(3000);
    return await this.failedStatusTag.count() > 0;
  }
}