import { useEffect, useState } from "react";
import Card from "./Card";

type User = {
    "id": number;
    "name": string;
    "username": string;
    "email": string;
    "address": {
      "street": string;
      "suite": string;
      "city": string;
      "zipcode": string;
      "geo": {
        "lat": string;
        "lng": string;
      }
    },
    "phone": string;
    "website": string;
    "company": {
      "name": string;
      "catchPhrase": string;
      "bs": string;
    }
};


export default function UserExplorer() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }
                const userData: User[] = await response.json();
                setUsers(userData);
            } catch (err) {
                setError(err instanceof Error ? err.message : "An unknown error occurred");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    if (users.length === 0) {
        return <p>No users found.</p>;
    }

    return (
        <section>
            {users.map(user => (
                <Card
                    key={user.id}
                    name={user.name}
                    username={user.username}
                    email={user.email}
                    phone={user.phone}
                    website={user.website}
                />
            ))}
        </section>
    );
}