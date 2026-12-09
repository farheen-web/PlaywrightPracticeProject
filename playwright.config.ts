
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  workers:4,
  forbidOnly:!!process.env.CI,
  retries: 3,
  timeout: 20000,
  expect: {timeout:10000},
  reporter: 'html',

  use: {
    actionTimeout:10000,
    trace: 'off',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'on',
    testIdAttribute: 'data-id',
    //viewport: {height:1000, width:900} if you want to make window as full size thenmake view port as null and add launchOptions
    // it is better to keep require viewport
    // viewport:null,
    // launchOptions:{
    //   args:['--start-maximized']
    // }
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
