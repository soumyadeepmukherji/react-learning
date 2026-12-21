import axios from "axios"
import { useEffect, useState } from "react"

const CatagoryMaster = () => {
    const[catagoryList, setCatagoryList] = useState([])

    const getAllCategory = async() => {
        const result = await axios.get('https://api.freeprojectapi.com/api/Enquiry/get-categories')
        const categoryRes = result.data.data
        setCatagoryList(categoryRes)
    }

    useEffect(() => {
        getAllCategory()
    },[])

    console.log(catagoryList)
    return (
        <>
        <h1>Category List</h1>
        <table>
            <thead>
                <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>STATUS</th>
                </tr>
            </thead>
            <tbody>
                {
                    catagoryList.map((user) => (
                        <tr key={user.categoryId}>
                            <td>{user.categoryId}</td>
                            <td>{user.categoryName}</td>
                            <td>{user.isActive ? 'Active' : 'Not Active'}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        </>
    )
}

export default CatagoryMaster