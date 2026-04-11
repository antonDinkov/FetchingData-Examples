import { useEffect, useState, type FormEvent } from "react";
import Card from "./Card";

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
    address?: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    company?: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
};

type CreateUserForm = {
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
};

const initialFormState: CreateUserForm = {
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
};


export default function UserExplorer() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState<CreateUserForm>(initialFormState);
    const [creating, setCreating] = useState(false);
    const [createError, setCreateError] = useState<string | null>(null);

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

    const handleCreateUser = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setCreateError(null);
        setCreating(true);

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to create user");
            }

            const createdUser = (await response.json()) as Partial<User>;
            const normalizedUser: User = {
                id: typeof createdUser.id === "number" ? createdUser.id : Date.now(),
                name: createdUser.name ?? formData.name,
                username: createdUser.username ?? formData.username,
                email: createdUser.email ?? formData.email,
                phone: createdUser.phone ?? formData.phone,
                website: createdUser.website ?? formData.website,
            };

            setUsers(prevUsers => [...prevUsers, normalizedUser]);
            setFormData(initialFormState);
        } catch (err) {
            setCreateError(err instanceof Error ? err.message : "An unknown error occurred");
        } finally {
            setCreating(false);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <section>
            <form onSubmit={handleCreateUser} style={{ marginBottom: "16px" }}>
                <h2>Create User</h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={event => setFormData(prev => ({ ...prev, name: event.target.value }))}
                    required
                />
                <input
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={event => setFormData(prev => ({ ...prev, username: event.target.value }))}
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={event => setFormData(prev => ({ ...prev, email: event.target.value }))}
                    required
                />
                <input
                    type="text"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={event => setFormData(prev => ({ ...prev, phone: event.target.value }))}
                    required
                />
                <input
                    type="text"
                    placeholder="Website"
                    value={formData.website}
                    onChange={event => setFormData(prev => ({ ...prev, website: event.target.value }))}
                    required
                />
                <button type="submit" disabled={creating}>
                    {creating ? "Creating..." : "Create User"}
                </button>
                {createError ? <p>Error: {createError}</p> : null}
            </form>

            {users.length === 0 ? <p>No users found.</p> : null}
            {users.map(user => (
                <Card
                    key={user.id}
                    name={user.name}
                    email={user.email}
                    phone={user.phone}
                    website={user.website}
                    company={user.company?.name ?? "-"}
                />
            ))}
        </section>
    );
}