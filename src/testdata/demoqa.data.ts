// src/testdata/demoqa.data.ts
export const DemoQAData = {
    users: {
        standard: {
            name: 'Sample Tester',
            email: 'tester@example.com'
        },
        empty: {
            name: '',
            email: ''
        },
        incorrect: {
            name: '',
            email: 'invalid-email'
        }
    },
    forms: {
        validFirstName: 'Sample',
        invalidFirstName: '123',
        validPhone: '1234567890',
        invalidPhone: '',
        validLastName: 'Tester',
        gender: 'Male'

    }
};
