import { test, expect } from '@playwright/test';

test('Login, select iPhone X, add to cart, checkout and verify', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Wait for page to load
  await page.waitForLoadState('domcontentloaded');
  
  // Sign in with valid credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');
  
  // Click Signin button
  await page.click('#signInBtn');
  
  // Wait for navigation to products page
  await page.waitForURL('**/shop', { timeout: 15000 });
  await page.waitForTimeout(2000);
  
  // Select iphone X product - click the first Add button
  // The first product is iphone X
  const addButtons = page.getByRole('button', { name: /Add/ });
  await addButtons.first().click();
  
  // Wait a moment for the product to be added
  await page.waitForTimeout(1000);
  
  // Navigate to cart by clicking checkout button at top
  const checkoutLink = page.locator('a:has-text("Checkout")').first();
  await checkoutLink.click();
  
  // Wait for cart page to load
  await page.waitForLoadState('domcontentloaded');
  
  // Verify iphone X is in the cart
  const cartItemLocator = page.locator('text=iphone X');
  await expect(cartItemLocator).toBeVisible();
  
  // Proceed to checkout
  const proceedButton = page.locator('button:has-text("Proceed")').first();
  if (await proceedButton.count() > 0) {
    await proceedButton.click();
    await page.waitForLoadState('domcontentloaded');
  }
  
  // Final verification - product is in checkout
  const checkoutProduct = page.locator('text=iphone X');
  await expect(checkoutProduct).toBeVisible();
});
