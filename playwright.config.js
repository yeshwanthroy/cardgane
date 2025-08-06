const { defineConfig } = require('@playwright/test');
 
module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
baseURL: 'https://your-url.com',
  },
  reporter: [['html'], ['list']],
});