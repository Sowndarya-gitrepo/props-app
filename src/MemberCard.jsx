export default function MemberCard({ name, role, online }) {
    return (
        <div style={{ border: "1px solid red", padding: 12, margin: 8, borderRadius: 6 }}>
            <h3>{name}</h3>
            <p>{role}</p>
            <strong style={{ color: online ? "green" : "grey" }}>
                {online ? "Online" : "Offline"}
            </strong>
        </div>
    )
}

