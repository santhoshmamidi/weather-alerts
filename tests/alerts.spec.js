import { test, expect } from '@playwright/test';

test.describe('Weather Alerts App', () => {
    test('should load and display alerts', async ({ page }) => {
        // Mock the API response
        await page.route('https://api.weather.gov/alerts?limit=500', async route => {
            const json = {
                features: [
                    {
                        id: '1',
                        properties: {
                            event: 'Flood Warning',
                            areaDesc: 'Somewhere, USA',
                            severity: 'Severe',
                            description: 'Flooding is expected.',
                            sent: '2023-10-27T10:00:00-05:00',
                            expires: '2023-10-27T12:00:00-05:00',
                        }
                    }
                ]
            };
            await route.fulfill({ json });
        });

        await page.goto('http://localhost:5173');

        // Check title
        await expect(page).toHaveTitle(/Vite \+ React/);
        await expect(page.locator('h1')).toContainText('Active Weather Alerts');

        // Check alert card presence
        const alertCard = page.locator('.alert-card').first();
        await expect(alertCard).toBeVisible();
        await expect(alertCard).toContainText('Flood Warning');
        await expect(alertCard).toContainText('Somewhere, USA');
        await expect(alertCard).toContainText('Severe');

        // Check expansion
        await expect(page.locator('.alert-description')).not.toBeVisible();
        await alertCard.click();
        await expect(page.locator('.alert-description')).toBeVisible();
        await expect(page.locator('.alert-description')).toContainText('Flooding is expected.');
    });

    test('should display error message on API failure', async ({ page }) => {
        await page.route('https://api.weather.gov/alerts?limit=500', async route => {
            await route.abort();
        });

        await page.goto('http://localhost:5173');
        await expect(page.locator('.error-message')).toBeVisible();
    });
});
