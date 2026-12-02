// src/tests/demoqa.page.spec.ts
import { test, expect } from '@playwright/test';
import { DemoQAPage } from '../pages/demoqa.page';

test.describe('DemoQA Landing Page Tests', () => {
    let demoQAPage: DemoQAPage;

    test.beforeEach(async ({ page }) => {
        demoQAPage = new DemoQAPage(page);

        await test.step('Navigate to DemoQA homepage', async () => {
            await demoQAPage.navigate();
            await demoQAPage.verifyPageLoaded();
        });
    });

    test('shows the main category cards', { tag: '@regression' }, async () => {
        await test.step('Verify all category cards are visible', async () => {
            const cards = [
                demoQAPage.elementsCard,
                demoQAPage.formsCard,
                demoQAPage.alertsCard,
                demoQAPage.widgetsCard,
                demoQAPage.interactionsCard,
            ];

            for (const card of cards) {
                await expect(card).toBeVisible();
            }
        });
    });

    test('opens the destination for each category card', { tag: '@regression' }, async () => {
        const navigationTests = [
            { name: 'Elements', navigate: () => demoQAPage.navigateToElements() },
            { name: 'Forms', navigate: () => demoQAPage.navigateToForms() },
            { name: 'Widgets', navigate: () => demoQAPage.navigateToWidgets() },
        ];

        for (const { name, navigate } of navigationTests) {
            await test.step(`Navigate to ${name} page and verify header`, async () => {
                const targetPage = await navigate();
                await targetPage.verifyPageLoaded();

                await demoQAPage.navigate(); // Navigate back to the homepage
                await demoQAPage.verifyPageLoaded();
                
            });
        }
    });
});
