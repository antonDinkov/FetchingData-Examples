type CardProps = {
    name: string;
    email: string;
    phone: string;
    website: string;
    company: string;
};

export default function Card({ name, email, phone, website, company }: CardProps) {
    return (
        <article className="user-card">
            <h2>{name}</h2>
            <p>{email}</p>
            <p>{phone}</p>
            <p>{website}</p>
            <p className="company-name">{company}</p>
        </article>
    );
}