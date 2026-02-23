import { Page } from '@playwright/test';
import fs from 'fs';

export async function captureStep(page: Page, stepName: string) {

  const dir = 'screenshots';

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  await page.screenshot({
    path: `${dir}/${stepName}-${timestamp}.png`,
    fullPage: true
  });
}