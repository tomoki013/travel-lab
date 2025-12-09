import { test, expect } from '@playwright/test';

test.describe('Project Page (MDX)', () => {
  test('should render MDX content and custom components', async ({ page }) => {
    // Go to the sample project page
    await page.goto('/projects/tokyo-exploration');

    // Check title
    await expect(page.getByRole('heading', { name: 'Project 01: Tokyo Vertical Exploration' })).toBeVisible();

    // Check custom component (Dashboard)
    const dashboard = page.getByText('TRIP_METRICS_V1');
    await expect(dashboard).toBeVisible();

    // Check prose content
    await expect(page.getByText('Elevation gain is directly correlated')).toBeVisible();
    
    // Check code block
    await expect(page.locator('pre')).toBeVisible();
  });
});
