import {test} from '@playwright/test';

test('get page title - Facebook', async ({page}) => {
  await page.goto('https://www.facebook.com');
  await page.waitForTimeout(2000);

  console.log('Page title:', await page.title());
  
  await page.goto('https://www.google.com');
  await page.waitForTimeout(3000);
  console.log('Page title:', await page.title());
});