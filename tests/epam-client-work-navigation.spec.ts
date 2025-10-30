import { test, expect } from '@playwright/test';

test.describe('EPAM Client Work Navigation', () => {
  test('should navigate to Client Work page through Services menu', async ({ page }) => {
    // Step 1: Navigate to https://www.epam.com/
    await page.goto('https://www.epam.com/');
    
    // Wait for page to load
    await expect(page).toHaveTitle(/EPAM | Software Engineering & Product Development Services/);
    
    // Step 2: Select "Services" from the header menu
    await page.getByRole('link', { name: 'Services' }).nth(1).click();
    
    // Verify we're on the Services page
    await expect(page).toHaveURL('https://www.epam.com/services');
    await expect(page).toHaveTitle('Services | EPAM');
    
    // Step 3: Click the "Explore Our Client Work" link
    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    
    // Verify we're on the Client Work page
    await expect(page).toHaveURL('https://www.epam.com/services/client-work');
    await expect(page).toHaveTitle('Client Work');
    
    // Step 4: Verify that the "Client Work" text is visible on the page
    await expect(page.locator('text=Client Work')).toBeVisible();
    
    // Additional verification - check the main heading
    await expect(page.locator('h1, [role="heading"]').filter({ hasText: 'Client Work' })).toBeVisible();
    
    // Verify breadcrumbs contain Client Work
    await expect(page.locator('nav[aria-label="Breadcrumbs"]')).toContainText('Client Work');
  });
});