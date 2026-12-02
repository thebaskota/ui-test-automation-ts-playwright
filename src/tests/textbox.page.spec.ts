// src/tests/textbox.page.spec.ts

import { test, expect } from '@playwright/test';
import { TextBoxPage } from '../pages/textbox.page';
import { DemoQAData } from '../testdata/demoqa.data';

test.describe('Text Box Page Tests', () => {
  let textBoxPage: TextBoxPage;

  test.beforeEach(async ({ page }) => {
    textBoxPage = new TextBoxPage(page);
    await textBoxPage.navigate();
    await textBoxPage.verifyPageLoaded();
  });

  test('shows the submitted name and email', { tag: '@regression' }, async () => {
    const { name, email } = DemoQAData.users.standard;

    await textBoxPage.fillForm(name, email);
    await textBoxPage.submitForm();

    await expect(textBoxPage.output).toBeVisible();
    await expect(textBoxPage.output).toContainText(name);
    await expect(textBoxPage.output).toContainText(email);
  });

  test('flags a malformed email and keeps the output hidden', { tag: '@regression' }, async () => {
    const nameOnly = DemoQAData.users.standard.name;
    const incorrectEmail = DemoQAData.users.incorrect.email;

    await textBoxPage.fillForm(nameOnly, incorrectEmail);
    await textBoxPage.submitForm();

    // Output section should NOT appear
    await expect(textBoxPage.output).toBeHidden();

    // Optional: check red border or invalid class on email field
    await expect(textBoxPage.emailInput).toHaveClass(/.*field-error.*/);
  });
});
