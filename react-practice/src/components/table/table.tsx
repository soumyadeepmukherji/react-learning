
export default function TableComponent({data}: any){
    return(
        <table className="mt-8">
            <thead>
                <tr>
                <th>S.no</th>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Remark</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item: any, index: any) => (
                    <tr key={index}>
                        <td>{index}</td>
                        <td>{item.firstName} {item.lastName}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.remark}</td>
                    </tr>
                    ))
                }
                
            </tbody>
        </table>
    )
}