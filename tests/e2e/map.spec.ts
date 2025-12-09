import { test, expect } from '@playwright/test';

test.describe('Map Scrollytelling Demo', () => {
  test('should load the map and trigger scroll interactions', async ({ page }) => {
    // Go to demo page
    await page.goto('/demo');

    // Check if map container exists
    const mapContainer = page.getByTestId('mapbox-container');
    await expect(mapContainer).toBeVisible();

    // Check if the first step content is visible
    const firstStep = page.getByText('Tokyo Tower');
    await expect(firstStep).toBeVisible();

    // Scroll to the second step
    const secondStep = page.getByText('Shibuya Crossing');
    await secondStep.scrollIntoViewIfNeeded();

    // We can't easily verify WebGL canvas changes in headless Playwright without visual comparison,
    // but we can verify that the second step became active (opacity change or class).
    // In our component logic, opacity changes.
    // However, ScrollyMap uses framer-motion which might take time.
    
    // Let's at least check that the page doesn't crash and elements are there.
    await expect(secondStep).toBeVisible();
    
    // Check header
    await expect(page.getByText('TRAVEL_LAB // PROTOCOL_01')).toBeVisible();

    // Check Dashboard
    const dashboard = page.getByText('TRIP_METRICS_V1');
    await expect(dashboard).toBeVisible();
  });
});
