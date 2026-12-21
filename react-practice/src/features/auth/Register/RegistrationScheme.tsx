import * as yup from 'yup'
export const RegistrationSchema = yup.object({
    firstName: yup
                .string()
                .min(3,'Min 3 char')
                .required('Required Field'),

    lastName: yup
                .string()
                .required('Required Field'),

    email: yup
            .string()
            .trim()
            .email('Enter Valid Email ID')
            .required('Required Field'),

    phone: yup
            .string()
            .trim()
            .matches(/^[6-9]\d{9}$/,'Enetr valid 10 digit number')
            .required('Required Field'),

    gender: yup
            .string()
            .required('Required Field'),

    dob: yup
        .date()
        .required('Required Field'),

    age: yup
        .number()
        .typeError('Age must be a Valid number')
        .required('Required Field')
        .min(18,'You must be at least 18 years old'),

    address: yup
            .string()
            .required('Required Field'),

    state: yup
            .string()
            .required('Required Field'),

    zipcode: yup
            .number()
            .required('Required Field'),
})

export type RegistartionFormValue = yup.InferType<typeof RegistrationSchema>