// src/pages/base/base.page.ts
import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
    protected readonly page: Page;
    protected abstract readonly PAGE_URL: string;
    protected abstract readonly PAGE_NAME: string;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Abstract method to verify that the page is loaded.
     * All subclasses must implement this.
     */
    abstract verifyPageLoaded(): Promise<void>;
    /**
     * Verifies that the current page URL matches the expected URL.
     */
    async verifyPageUrl(): Promise<void> {
        await expect(this.page).toHaveURL(this.PAGE_URL);
    }

    /**
     * Verifies that the page title matches the expected title.
     * @param expectedTitle The expected page title.
     */
    protected async verifyPageTitle(expectedTitle: string): Promise<void> {
        await expect(this.page).toHaveTitle(expectedTitle);
    }

    /**
     * Verifies that the element is visible on the page.
     * @param element The element locator to check visibility.
     */
    protected async verifyElementVisible(element: Locator): Promise<void> {
        await expect(element).toBeVisible();
    }
    
    /**
     * Navigates to the page URL and verifies the page URL matches the expected one.
     */
    async navigate(): Promise<void> {
        await this.page.goto(this.PAGE_URL, { waitUntil: 'domcontentloaded' });
        await this.verifyPageUrl();
    }

   public getPageName(): string {
        return this.PAGE_NAME;
    }
 
}
