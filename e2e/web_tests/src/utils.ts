import type { Page } from "@playwright/test";

export const removeAds = async (page: Page) => {
    await page.evaluate(() => {
        document.getElementById('google_esf')?.remove();
        document.getElementById('adplus-anchor')?.remove();
    });
}