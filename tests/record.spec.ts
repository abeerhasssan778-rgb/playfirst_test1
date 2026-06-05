import { test } from '@playwright/test';

test('record_test', async ({ page, context }) => {

  await context.tracing.start({
    snapshots: true,
    screenshots: true,
    sources: true,
  });

  await page.goto('https://www.google.com/?zx=1780221325625');

  await page.getByRole('combobox', { name: 'Search' }).click();

  await page.getByRole('combobox', { name: 'Search' }).fill('image');



  await page.waitForLoadState('networkidle');

  await context.tracing.stop({
    path: 'trace11.zip',
  });

});