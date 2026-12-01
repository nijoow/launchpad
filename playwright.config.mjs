import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:3132' },
  webServer: {
    command: 'node .yarn/releases/yarn-4.3.1.cjs start --hostname 127.0.0.1 --port 3132',
    url: 'http://127.0.0.1:3132',
    reuseExistingServer: false,
  },
});
