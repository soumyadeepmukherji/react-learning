import { useState } from "react"
import ContactFrom from "../features/contact/ContactForm"
import type { ContactFormValues } from "../features/contact/schemas/auth.schema"
import TableComponent from "../components/table/table"

export default function HomePage() {

    const [data, setData] = useState<ContactFormValues[]>([])

    const handleData = (data: ContactFormValues) => {
        setData((prev) => [...prev,data])
    }

    console.log('Data : ',data)

    return (
        <>

        <ContactFrom onSendData={handleData} />
        
        <TableComponent data={data} />
        </>
    )
}