import { QueryClient, useMutation, useQuery } from "@tanstack/react-query";
import { useState, type ChangeEvent, type FormEvent } from "react";
import Card from "./Card";
import "./UsersView.css";

type User = {
    id: number;
    name: string;
    email: string;
    phone: string;
    website: string;
    company?: {
        name: string;
    };
};

type CreateUserForm = {
    name: string;
    email: string;
    phone: string;
    website: string;
    company: string;
};

const USERS_QUERY_KEY = ["users"] as const;
const usersQueryClient = new QueryClient();

const initialFormState: CreateUserForm = {
    name: "",
    email: "",
    phone: "",
    website: "",
    company: "",
};

async function fetchUsers(): Promise<User[]> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    return response.json() as Promise<User[]>;
}

async function createUser(formData: CreateUserForm): Promise<User> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            website: formData.website,
            company: {
                name: formData.company,
            },
        }),
    });

    if (!response.ok) {
        throw new Error("Failed to create user");
    }

    const created = (await response.json()) as Partial<User>;

    return {
        id: typeof created.id === "number" ? created.id : Date.now(),
        name: created.name ?? formData.name,
        email: created.email ?? formData.email,
        phone: created.phone ?? formData.phone,
        website: created.website ?? formData.website,
        company: {
            name: created.company?.name ?? formData.company,
        },
    };
}

export default function UsersView() {
    const [formData, setFormData] = useState<CreateUserForm>(initialFormState);

    const {
        data: users = [],
        isLoading,
        isError,
        error,
    } = useQuery(
        {
            queryKey: USERS_QUERY_KEY,
            queryFn: fetchUsers,
        },
        usersQueryClient,
    );

    const createUserMutation = useMutation(
        {
            mutationFn: createUser,
            onSuccess: (createdUser) => {
                usersQueryClient.setQueryData<User[]>(USERS_QUERY_KEY, (previousUsers = []) => [
                    ...previousUsers,
                    createdUser,
                ]);
                setFormData(initialFormState);
            },
        },
        usersQueryClient,
    );

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        createUserMutation.mutate(formData);
    };

    if (isLoading) {
        return <p className="status-message">Loading users...</p>;
    }

    if (isError) {
        return <p className="status-message">Error: {error?.message ?? "Something went wrong"}</p>;
    }

    return (
        <section className="users-view">
            <h1 className="users-view-title">Users View</h1>

            <form className="create-user-form" onSubmit={handleSubmit}>
                <input
                    name="name"
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="phone"
                    type="text"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="website"
                    type="text"
                    placeholder="Website"
                    value={formData.website}
                    onChange={handleInputChange}
                    required
                />
                <input
                    name="company"
                    type="text"
                    placeholder="Company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                />
                <button type="submit" disabled={createUserMutation.isPending}>
                    {createUserMutation.isPending ? "Creating..." : "Create user"}
                </button>
            </form>

            {createUserMutation.isError ? (
                <p className="status-message">
                    Error: {createUserMutation.error?.message ?? "Could not create user"}
                </p>
            ) : null}

            <div className="users-grid">
                {users.map((user) => (
                    <Card
                        key={user.id}
                        name={user.name}
                        email={user.email}
                        phone={user.phone}
                        website={user.website}
                        company={user.company?.name ?? "-"}
                    />
                ))}
            </div>
        </section>
    );
}