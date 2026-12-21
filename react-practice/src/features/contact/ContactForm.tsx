import { useForm } from "react-hook-form"
import { ContactSchema, type ContactFormValues } from "./schemas/auth.schema"
import { yupResolver } from "@hookform/resolvers/yup"

interface Data{
    onSendData: (data: any) => void
}

export default function ContactFrom({onSendData}: Data){
    const{register,handleSubmit,reset, formState: {errors,isSubmitting,isSubmitted,touchedFields,dirtyFields}} = useForm<ContactFormValues>({
        resolver: yupResolver(ContactSchema),
        mode: 'onTouched',
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            remark: ''
        }
    })

    const getError = (field: keyof ContactFormValues) => {
        const isTouchedAndDirty = touchedFields[field] && dirtyFields[field]
        if(errors[field] && (isTouchedAndDirty || isSubmitted)){
            return errors[field]?.message
        }
        return undefined
    }

    const onSubmit = async(data: ContactFormValues) => {
        console.log('Contact data : ',data)
        onSendData(data)
        reset()
    }
    
    return(
        <>
        <form onSubmit={handleSubmit(onSubmit)} className="form">
            <h3 className="form-heading">Conatct Form</h3> <span></span>
            <div className="form-field">
                <label>First Name : </label>
                <input
                type="text"
                {...register('firstName')}
                className="input-field"
                />

                {
                    getError('firstName') && (
                        <small className="error">{getError('firstName')}</small>
                    )
                }
            </div>

            <div className="form-field">
                <label>Last Name : </label>
                <input
                type="text"
                {...register('lastName')}
                className="input-field"
                />

                {
                    getError('lastName') && (
                        <small className="error">{getError('lastName')}</small>
                    )
                }
            </div>

            <div className="form-field">
                <label>Email : </label>
                <input
                type="email"
                {...register('email')}
                className="input-field"
                />

                {
                    getError('email') && (
                        <small className="error">{getError('email')}</small>
                    )
                }
            </div>

            <div className="form-field">
                <label>Mobile.No : </label>
                <input
                type="tel"
                {...register('phone')}
                className="input-field"
                />

                {
                    getError('phone') && (
                        <small className="error">{getError('phone')}</small>
                    )
                }
            </div>

            <div className="form-field full-grid">
                <label>Remark : </label>
                <textarea
                {...register('remark')}
                cols={20}
                className="text-field"
                >
                
                </textarea>

                {
                    getError('remark') && (
                        <small className="error">{getError('remark')}</small>
                    )
                }
            </div>

            <div className="button-field full-grid">
                <button type="submit" disabled={isSubmitting} className="btn full primary-btn">{isSubmitting ? 'Submitting ...' : 'Submit'}</button>
            </div>
        </form>
        </>
    )
}