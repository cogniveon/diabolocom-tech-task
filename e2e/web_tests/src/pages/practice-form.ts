import test, { expect, type Locator, type Page } from "@playwright/test";
import { removeAds } from "../utils";

export class PracticeFormPage {
    private practiceFormWrapper: Locator;
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private emailInput: Locator;
    private genderInputWrapper: Locator;
    private mobileInput: Locator;
    private dobInput: Locator;
    private subjectsInput: Locator;
    private hobbiesInputWrapper: Locator;
    private uploadPictureInput: Locator;
    private currentAddressInput: Locator;
    private stateInputWrapper: Locator;
    private cityInputWrapper: Locator;
    private submitButton: Locator;
    private modalContent: Locator;

    constructor(private page: Page) {
        this.practiceFormWrapper = this.page.locator('.practice-form-wrapper');
        this.firstNameInput = this.page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = this.page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = this.page.getByRole('textbox', { name: 'name@example.com' });
        this.genderInputWrapper = this.page.locator("#genterWrapper");
        this.mobileInput = this.page.getByRole('textbox', { name: 'Mobile Number' });
        this.dobInput = this.page.locator('#dateOfBirth');
        this.subjectsInput = this.page.locator('#subjectsInput');
        this.hobbiesInputWrapper = this.page.locator('#hobbiesWrapper');
        this.uploadPictureInput = this.page.locator("#uploadPicture");
        this.currentAddressInput = this.page.locator("#currentAddress");
        this.stateInputWrapper = this.page.locator('#state');
        this.cityInputWrapper = this.page.locator('#city');
        this.submitButton = this.page.getByRole('button', { name: 'Submit' });
        this.modalContent = this.page.locator(".modal-content");
    }

    async goto() {
        await this.page.goto('/automation-practice-form');
        await this.practiceFormWrapper.waitFor({ state: 'visible' });
    }

    async fillForm(form: {
        firstName: string;
        lastName: string;
        email: string;
        gender: "Male" | "Female" | "Other";
        mobile: string;
        dob: Date;
        subjects: string[];
        hobbies: ("Sports" | "Reading" | "Music")[];
        currentAddress: string;
        state: string;
        city: string;
    }) {
        await test.step('Fill form', async () => {
            await this.firstNameInput.fill(form.firstName);
            await this.lastNameInput.fill(form.lastName);
            await this.emailInput.fill(form.email);
            await this.genderInputWrapper.getByText(form.gender, { exact: true }).click();
            await this.mobileInput.fill(form.mobile);

            await test.step(`Fill date of birth: ${form.dob.toLocaleDateString()}`, async () => {
                await this.dobInput.locator('input').click();
                await this.dobInput.getByRole('combobox').nth(1).selectOption(form.dob.getFullYear().toString());
                await this.dobInput.getByRole('combobox').nth(0).selectOption(form.dob.getMonth().toString());
                await this.dobInput.locator(".react-datepicker__day", { hasText: form.dob.getDate().toString() }).click();
            });

            await test.step(`Fill subjects: ${form.subjects.join(', ')}`, async () => {


                for (const subject of form.subjects) {
                    await this.subjectsInput.fill(subject);
                    await this.page.locator('.subjects-auto-complete__option', { hasText: subject }).click();
                }
            });

            await test.step(`Fill hobbies: ${form.hobbies.join(', ')}`, async () => {
                for (const hobby of form.hobbies) {
                    await this.hobbiesInputWrapper.getByText(hobby).click();
                }
            });

            await this.uploadPictureInput.setInputFiles('test-data/test-image.png');

            await this.currentAddressInput.fill(form.currentAddress);

            await test.step(`Fill state: ${form.state}`, async () => {
                await this.stateInputWrapper.click();
                await this.stateInputWrapper.locator('input').fill(form.state);
                await this.stateInputWrapper.locator('#react-select-3-option-0').click();
            });

            await test.step(`Fill city: ${form.city}`, async () => {
                await this.cityInputWrapper.click();
                await this.cityInputWrapper.locator('input').fill(form.city);
                await this.cityInputWrapper.locator('#react-select-4-option-0').click();
            });

            await this.submitButton.click();
        });
    }

    async assertResultSnapshot() {
        await this.modalContent.waitFor({ state: 'visible' });
        await removeAds(this.page);
        await expect(this.modalContent.locator("tbody")).toHaveScreenshot(
            { animations: 'disabled', maxDiffPixelRatio: 0.02 }
        );
    }

    async assertEmailInvalidError() {
        await expect(this.emailInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    }
}