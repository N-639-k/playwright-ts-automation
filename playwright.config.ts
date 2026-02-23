import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,

  reporter: [
    ['html', { open: 'always' }]
  ],

  use: {
    headless: false,

    launchOptions: {
      slowMo: 800
    },

    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ]
});