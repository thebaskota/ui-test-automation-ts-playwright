// src/tests/elements.page.spec.ts
import { test, expect } from '@playwright/test';
import { ElementsPage } from '../pages/elements.page';

test.describe('Elements Page Tests', () => {
  let elementsPage: ElementsPage;

  test.beforeEach(async ({ page }) => {
    elementsPage = new ElementsPage(page);
    await elementsPage.navigate();
    await elementsPage.verifyPageLoaded();
  });

  test('shows the Text Box and Check Box menu items', { tag: '@regression' }, async () => {
    await expect(elementsPage.textBoxMenuItem).toBeVisible();
    await expect(elementsPage.checkBoxMenuItem).toBeVisible();
  });

  test('opens the Text Box page from the Elements menu', { tag: '@regression' }, async () => {
    const textBoxPage = await elementsPage.navigateToTextBox();
    await textBoxPage.verifyPageLoaded();

  });
});
