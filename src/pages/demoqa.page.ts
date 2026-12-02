// src/pages/demoqa.page.ts
import { Page } from '@playwright/test';
import { BasePage } from './base/base.page';
import { ElementsPage } from './elements.page';
import { FormsPage } from './forms.page';
import { AlertsPage } from './alerts.page';
import { WidgetsPage } from './widgets.page';
import { InteractionsPage } from './interactions.page';

export class DemoQAPage extends BasePage {
    protected readonly PAGE_URL = '/';
    protected readonly PAGE_NAME = 'DemoQA Landing';

    // Locator getters
    get banner() { return this.page.locator('div.home-banner'); }
    get elementsCard() { return this.categoryCard('Elements'); }
    get formsCard() { return this.categoryCard('Forms'); }
    get alertsCard() { return this.categoryCard('Alerts, Frame & Windows'); }
    get widgetsCard() { return this.categoryCard('Widgets'); }
    get interactionsCard() { return this.categoryCard('Interactions'); }

    private categoryCard(name: string) {
        return this.page.locator('.top-card').filter({
            has: this.page.getByRole('heading', { name, exact: true }),
        });
    }

    constructor(page: Page) {
        super(page);
    }

    // Page verification Required by BasePage
    async verifyPageLoaded(): Promise<void> {
        await this.verifyPageUrl();
        await this.verifyElementVisible(this.banner);
        await this.verifyElementVisible(this.elementsCard);
    }

    // Navigation methods
    async navigateToElements(): Promise<ElementsPage> {
        await this.elementsCard.click();
        return new ElementsPage(this.page);
    }

    async navigateToForms(): Promise<FormsPage> {
        await this.formsCard.click();
        return new FormsPage(this.page);
    }

    async navigateToAlerts(): Promise<AlertsPage> {
        await this.alertsCard.click();
        return new AlertsPage(this.page);
    }

    async navigateToWidgets(): Promise<WidgetsPage> {
        await this.widgetsCard.click();
        return new WidgetsPage(this.page);
    }

    async navigateToInteractions(): Promise<InteractionsPage> {
        await this.interactionsCard.click();
        return new InteractionsPage(this.page);
    }

    // Page verification
    async verifypageLoaded(): Promise<void> {
        await this.verifyPageUrl();
        await this.verifyElementVisible(this.banner);
        await this.verifyElementVisible(this.elementsCard);
    }

    // Common actions
    async clickAllCategoryCards(): Promise<void> {
        const cards = [
            this.elementsCard,
            this.formsCard,
            this.alertsCard,
            this.widgetsCard,
            this.interactionsCard
        ];

        for (const card of cards) {
            await card.click();
            await this.page.goBack();
        }
    }
}
