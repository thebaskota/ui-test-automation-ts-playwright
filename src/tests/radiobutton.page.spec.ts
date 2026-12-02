// src/tests/radiobutton.page.spec.ts

import { test, expect } from '@playwright/test';
import { RadioButtonPage } from '../pages/radiobutton.page';

test.describe('Radio Button Page Tests', () => {
  let radioButtonPage: RadioButtonPage;

  test.beforeEach(async ({ page }) => {
    radioButtonPage = new RadioButtonPage(page);
    await radioButtonPage.navigate();
    await radioButtonPage.verifyPageLoaded();
  });

  test('shows Yes after selecting the Yes radio button', { tag: '@regression' }, async () => {
    await radioButtonPage.selectYes();
    await expect(radioButtonPage.resultText).toHaveText('Yes');
  });

  test('shows Impressive after selecting the Impressive radio button', { tag: '@regression' }, async () => {
    await radioButtonPage.selectImpressive();
    await expect(radioButtonPage.resultText).toHaveText('Impressive');
  });

  test('has a disabled No radio button', { tag: '@regression' }, async () => {
    await expect(radioButtonPage.noRadio).toBeDisabled();
  });
});
