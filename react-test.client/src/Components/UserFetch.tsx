import React, { useEffect, useState } from 'react';

interface IUser {
  id: number;
  name: string;
  email: string;
}

export default function User() {
    const [users, setUsers] = useState<IUser[]>([]);

    useEffect(() => {
        fetch('https://localhost:7202/api/User')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error("Fetch error:", err));
    }, []);


    return (
        <div>
        <h1>
        Users
        </h1>
          <ul>
            {users.map(u => <li key={u.id}>{u.name} {u.email}
            </li>)}
        </ul>
        </div>
      
    );
}

