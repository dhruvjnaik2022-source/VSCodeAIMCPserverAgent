import { test } from '@playwright/test';

test('Diagnostic - inspect page structure after login', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Wait for page to load
  await page.waitForLoadState('domcontentloaded');
  
  // Sign in with valid credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  
  // Click Signin button
  await page.click('#signInBtn');
  
  // Wait a bit for page to load
  await page.waitForTimeout(5000);
  
  // Check for any alert/modal and dismiss it
  const alerts = await page.locator('text=Old password').count();
  if (alerts > 0) {
    console.log('Found password warning alert');
    const okButton = page.locator('button:has-text("Okay")');
    if (await okButton.count() > 0) {
      await okButton.click();
      await page.waitForTimeout(2000);
    }
  }
  
  // Get page URL
  console.log('Current URL:', page.url());
  
  // Get page content
  const allText = await page.innerText('body');
  console.log('Page text after login:', allText.substring(0, 500));
  
  // Check for iPhone text
  const hasIPhone = await page.locator('text=iPhone').count();
  console.log('Elements with iPhone text:', hasIPhone);
  
  // Get all buttons
  const buttons = await page.locator('button').count();
  console.log('Total buttons:', buttons);
  
  // Get button texts
  const buttonTexts = await page.locator('button').allTextContents();
  console.log('Button texts:', buttonTexts);
  
  // Get all products
  const products = await page.locator('div.card-body').count();
  console.log('Product cards:', products);
  
  // Get HTML content
  const html = await page.content();
  const iPhoneIndex = html.indexOf('iPhone');
  if (iPhoneIndex > 0) {
    console.log('iPhone found in HTML at:', html.substring(Math.max(0, iPhoneIndex - 100), iPhoneIndex + 100));
  } else {
    console.log('iPhone NOT found in HTML');
  }
  
  // Get product titles
  if (products > 0) {
    const productTexts = await page.locator('h4.card-title').allTextContents();
    console.log('Product titles:', productTexts);
  }
  
  // Take a screenshot
  await page.screenshot({ path: 'diagnostic-screenshot.png' });
  console.log('Screenshot saved');
});
