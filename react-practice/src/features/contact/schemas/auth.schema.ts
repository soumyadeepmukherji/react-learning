import * as yup from 'yup'

export const ContactSchema = yup.object({
    firstName: yup
                .string()
                .min(3, 'Name should be of 3 characters')
                .required('Required Field'),

    lastName: yup
               .string()
               .required('Required Field'),

    email: yup
            .string()
            .trim()
            .email('Enter valid EmailId')
            .required('Required Field'),

    phone: yup
            .string()
            .trim()
            .matches(/^[6-9]\d{9}$/,'Enter 10 digit mobile number')
            .required('Required Field'),

    remark: yup
            .string()
            .max(20, 'Max 20 charater')
})

export type ContactFormValues = yup.InferType<typeof ContactSchema>