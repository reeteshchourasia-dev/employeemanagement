import DataTable from 'react-data-table-component';
import { useSelector } from 'react-redux';
import { useMemo } from "react";
const columns = [
    { name: 'First Name', selector: row => row.firstName, sortable: true, filterable: true },
    { name: 'Last Name', selector: row => row.lastName, sortable: true },
    { name: 'Email', selector: row => row.email, sortable: true },
    { name: 'Gender', selector: row => row.gender, sortable: true },
    { name: 'Age', selector: row => row.age, sortable: true },
    { name: 'Phone', selector: row => row.phone, sortable: true },
    { name: 'Department', selector: row => row.company.department, sortable: true },
];

export default function DaTable(text) {
    let items = useSelector((state) => state.employee.items.users);

    // this is code for singal column
    //     const filteredProducts = useMemo(() => {
    //     return items?.filter((item) =>
    //       item.firstName.toLowerCase().includes(text.text)
    //     );
    //   }, [items, text.text]);

    const filteredProducts = useMemo(() => {
        return items?.filter(item =>
            Object.values(item).some(val =>
                val !== null &&
                val !== undefined &&
                String(val).toLowerCase().includes(text.text)
            )
        );
    }, [items, text.text]);

    return <DataTable columns={columns} data={filteredProducts} pagination />;
}