type CardProps = {
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
};

export default function Card({ name, username, email, phone, website }: CardProps) {
    return (
        <article
            style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
            }}
        >
            <h2>{name} ({username})</h2>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <p>Website: {website}</p>
        </article>
    );
}