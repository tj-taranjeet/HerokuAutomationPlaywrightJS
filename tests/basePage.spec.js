import { test } from '../fixtures.js';
import { expect } from '@playwright/test';

test('Test: Go to Base URL', async ({page, basePage}) => {
    await basePage.launchInternerHeroku();
    const pageHeader = await page.locator("//h1[@class='heading']");
    await expect(pageHeader).toHaveText("Welcome to the-internet");
})