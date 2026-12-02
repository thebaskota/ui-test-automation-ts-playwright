// src/pages/practice-form.page.ts
import { Page } from '@playwright/test';
import { BasePage } from './base/base.page';

export class PracticeFormPage extends BasePage {
    protected readonly PAGE_URL = '/automation-practice-form';
    protected readonly PAGE_NAME = 'Practice Form';

    constructor(page: Page) {
        super(page);
    }

    // Locators
    get header() { return this.page.locator('.practice-form-wrapper h5'); }
    get firstNameInput() { return this.page.getByPlaceholder('First Name', { exact: true }); }
    get lastNameInput() { return this.page.getByPlaceholder('Last Name', { exact: true }); }
    get emailInput() { return this.page.getByPlaceholder('name@example.com', { exact: true }); }
    get genderRadioMale() { return this.page.locator('label[for="gender-radio-1"]'); }
    get genderRadioFemale() { return this.page.locator('label[for="gender-radio-2"]'); }
    get mobileNumberInput() { return this.page.getByPlaceholder('Mobile Number', { exact: true }); }
    get submitButton() { return this.page.getByRole('button', { name: 'Submit', exact: true }); }
    get confirmationModal() { return this.page.getByRole('dialog'); }
    get validatedForm() { return this.page.locator('form.was-validated'); }
    get invalidMobileNumberInput() { return this.mobileNumberInput.and(this.page.locator(':invalid')); }
    get invalidEmailInput() { return this.emailInput.and(this.page.locator(':invalid')); }

    confirmationValue(label: string) {
        return this.confirmationModal.getByRole('row').filter({
            has: this.page.getByRole('cell', { name: label, exact: true }),
        }).getByRole('cell').last();
    }

    // Page verification Required by BasePage
    async verifyPageLoaded(): Promise<void> {
        await this.verifyPageUrl();
        await this.verifyElementVisible(this.firstNameInput);
        await this.verifyElementVisible(this.submitButton);
    }

    // Actions
    async fillForm(firstName: string, lastName: string, email: string, phone: string, gender: string = 'Male'): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        
        // Select gender based on the provided value
        if (gender.toLowerCase() === 'male') {
            await this.genderRadioMale.click();
        } else if (gender.toLowerCase() === 'female') {
            await this.genderRadioFemale.click();
        } else {
            throw new Error(`Unsupported gender: ${gender}`);
        }
        
        await this.mobileNumberInput.fill(phone);
    }

    async submitForm(): Promise<void> {
        await this.submitButton.click();
    }

    async verifySubmission(): Promise<void> {
        await this.verifyElementVisible(this.confirmationModal);
    }
}
