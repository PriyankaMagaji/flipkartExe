import { PlaywrightTestConfig } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

const config: PlaywrightTestConfig = {
  timeout: 120000,
  retries: 0,
  testDir: './tests',
  reporter: [
    ['list'],
    ['allure-playwright']
  ],
  use: {
    headless: true,
    baseURL: process.env.FLIPKART_URL || 'https://www.flipkart.com',
    viewport: { width: 1280, height: 800 },
    actionTimeout: 20000,
    navigationTimeout: 60000,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    storageState: undefined
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' }
    }
  ]
};

export default config;