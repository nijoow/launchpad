import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { chromium, test } from '@playwright/test';

const exec = promisify(execFile);

for (const script of ['verify-browser.cjs', 'verify-piano.cjs']) {
  test(script, async ({ baseURL }, testInfo) => {
    test.setTimeout(180_000);
    try {
      const result = await exec(process.execPath, ['scripts/' + script, baseURL], {
        timeout: 150_000,
        env: {
          ...process.env,
          CHROMIUM_PATH: chromium.executablePath(),
          VERIFY_OUTPUT: testInfo.outputPath('evidence'),
        },
      });
      await testInfo.attach('verification log', { body: result.stdout, contentType: 'text/plain' });
    } catch (error) {
      await testInfo.attach('verification log', {
        body: [error.stdout, error.stderr].filter(Boolean).join('\n'),
        contentType: 'text/plain',
      });
      throw error;
    }
  });
}
