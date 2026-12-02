import { test, expect } from '@playwright/test';
import { PracticeFormPage } from '../pages/practice-form.page';
import { DemoQAData } from '../testdata/demoqa.data';

const { validFirstName: firstName, validLastName: lastName, validPhone: phone, gender } = DemoQAData.forms;
const { email } = DemoQAData.users.standard;

test.describe('Practice Form Page Tests', () => {
    let practiceFormPage: PracticeFormPage;

    test.beforeEach(async ({ page }) => {
        practiceFormPage = new PracticeFormPage(page);
        await practiceFormPage.navigate();
        await practiceFormPage.verifyPageLoaded();
    });

    test('shows the submitted name, email, and phone in the confirmation', { tag: '@smoke' }, async () => {
        await practiceFormPage.fillForm(firstName, lastName, email, phone, gender);
        await practiceFormPage.submitForm();

        await expect(practiceFormPage.confirmationModal).toBeVisible();
        await expect(practiceFormPage.confirmationValue('Student Name')).toHaveText(`${firstName} ${lastName}`);
        await expect(practiceFormPage.confirmationValue('Student Email')).toHaveText(email);
        await expect(practiceFormPage.confirmationValue('Mobile')).toHaveText(phone);
    });

    test('flags a missing phone number and prevents confirmation', { tag: '@smoke' }, async () => {
        await practiceFormPage.fillForm(firstName, lastName, email, DemoQAData.forms.invalidPhone, gender);
        await practiceFormPage.submitForm();

        await expect(practiceFormPage.validatedForm).toBeVisible();
        await expect(practiceFormPage.invalidMobileNumberInput).toBeVisible();
        await expect(practiceFormPage.confirmationModal).toBeHidden();
    });

    test('flags a malformed email and prevents confirmation', { tag: '@regression' }, async () => {
        const invalidEmail = DemoQAData.users.incorrect.email;
        await practiceFormPage.fillForm(firstName, lastName, invalidEmail, phone, gender);
        await practiceFormPage.submitForm();

        await expect(practiceFormPage.validatedForm).toBeVisible();
        await expect(practiceFormPage.invalidEmailInput).toBeVisible();
        await expect(practiceFormPage.confirmationModal).toBeHidden();
    });
});
