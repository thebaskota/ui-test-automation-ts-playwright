// src/tests/droppable.page.spec.ts
import { test, expect } from '@playwright/test';
import { DroppablePage } from '../pages/droppable.page';

test.describe('Droppable Page Tests', () => {
  let droppablePage: DroppablePage;

  test.beforeEach(async ({ page }) => {
    droppablePage = new DroppablePage(page);
    await droppablePage.navigate();
    await droppablePage.verifyPageLoaded();
  });

  test('shows confirmation after dropping the draggable element', { tag: '@regression' }, async () => {
    await droppablePage.dragToTarget();
    await expect(droppablePage.dropText).toHaveText('Dropped!');
  });
});
