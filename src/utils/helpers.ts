import { Page } from '@playwright/test';

export async function safeClick(page: Page, selector: string) {
  const el = page.locator(selector);
  await el.waitFor({ state: 'visible', timeout: 15000 });
  await el.click();
}