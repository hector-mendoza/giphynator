import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.{js,mjs,ts}',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:3102',
    reducedMotion: 'reduce',
    // Set PW_CHROMIUM_PATH to use a Chromium that is already installed.
    launchOptions: { executablePath: process.env.PW_CHROMIUM_PATH || undefined },
  },
  webServer: {
    command: 'npm run start -- -p 3102',
    url: 'http://localhost:3102/',
    reuseExistingServer: false,
    env: {
      GIPHY_API_KEY: 'e2e-fake-key',
      NODE_OPTIONS: '--require ./e2e/mock-giphy.cjs',
    },
  },
});
