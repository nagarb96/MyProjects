    import { useState, useEffect } from "react";

    


    function Users() {
        
        const [userList , setUserList] = useState([]);
        const [loading, setLoading] = useState(false);
        const [error, setError] = useState("");

        function fetchUsers() {
        setError("");
        setLoading(true);
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            setUserList(data);
        })
        .catch(error => {
            console.error('Error fetching users:', error);
            setError('Error fetching users');
        })
        .finally(() => {
            setLoading(false);
        })
        }

        useEffect(() => {
            fetchUsers();    
            
            // Cleanup function 
            // return () => {
            //     console.log("Data Cleanup");
            // }
        }, []);
        
        return (
            <>
            <h2>User List</h2>
            <button onClick={fetchUsers}>Fetch Users</button>
            {loading ? (<h3>Loading...</h3>) : error ?( (
                <h3>Error: {error}</h3>)
            ) : (
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>City</th>
            </tr>
        </thead>

        <tbody>
            {userList.map(user => (
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.address.city}</td>
                </tr>
            ))}
        </tbody>
    </table>
    
)
}
            </>
        )
    }

    export default Users;