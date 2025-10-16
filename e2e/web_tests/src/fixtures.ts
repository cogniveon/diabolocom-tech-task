import { test as base } from "@playwright/test";
import { PracticeFormPage } from "./pages/practice-form";


const DEFAULT_FORM_DATA = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    gender: 'Male' as const,
    mobile: '1234567890',
    dob: new Date(2000, 10, 17),
    subjects: ['Maths'],
    hobbies: ['Reading' as const, 'Music' as const],
    currentAddress: '123 Main St',
    state: 'NCR',
    city: 'Delhi',
};

export type Options = {
    defaultFormData: typeof DEFAULT_FORM_DATA;
}


export const test = base.extend<Options & { practiceFormPage: PracticeFormPage }>({
    defaultFormData: DEFAULT_FORM_DATA,
    practiceFormPage: async ({ page }, use) => {
        const practiceFormPage = new PracticeFormPage(page);
        await use(practiceFormPage);
    },
});

export { expect } from "@playwright/test";