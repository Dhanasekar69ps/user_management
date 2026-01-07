import { useEffect, useState } from "react";
import axios from "axios";


export default function UserTable() {
const [users, setUsers] = useState([]);


useEffect(() => {
axios.get("/api/users").then(res => setUsers(res.data));
}, []);


return (
<table className="w-full bg-white rounded">
<thead>
<tr className="border-b">
<th>Name</th><th>Email</th><th>Role</th>
</tr>
</thead>
<tbody>
{users.map((u: any) => (
<tr key={u.id} className="border-b">
<td>{u.name}</td>
<td>{u.email}</td>
<td>{u.role}</td>
</tr>
))}
</tbody>
</table>
);
}