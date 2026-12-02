// src/pages/droppable.page.ts
import { Page } from '@playwright/test';
import { BasePage } from './base/base.page';

export class DroppablePage extends BasePage {
    protected readonly PAGE_URL = '/droppable';
    protected readonly PAGE_NAME = 'Droppable';

    constructor(page: Page) {
        super(page);
    }

    // Locators
    get draggable() { return this.page.locator('#draggable'); }
    get dropTarget() { return this.page.locator('#simpleDropContainer #droppable'); }
    get dropText() { return this.page.locator('#simpleDropContainer #droppable p'); }

    // Page verification Required by BasePage
    async verifyPageLoaded(): Promise<void> {
        await this.verifyPageUrl();
        await this.verifyElementVisible(this.draggable);
        await this.verifyElementVisible(this.dropTarget);
    }

    // Actions
    async dragToTarget(): Promise<void> {
        await this.draggable.dragTo(this.dropTarget, { steps: 10 });
    }

}
