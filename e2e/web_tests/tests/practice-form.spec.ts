import { test } from "../src/fixtures";

test.describe('Practice Form', () => {
    test("should submit a valid form", async ({ practiceFormPage, defaultFormData }) => {
        await practiceFormPage.goto();
        await practiceFormPage.fillForm(defaultFormData);
        await practiceFormPage.assertResultSnapshot();
    });

    test("should not submit a form with invalid data", async ({ practiceFormPage, defaultFormData }) => {
        await practiceFormPage.goto();
        await practiceFormPage.fillForm({...defaultFormData, email: 'invalid-email'});
        await practiceFormPage.assertEmailInvalidError();
    });
});