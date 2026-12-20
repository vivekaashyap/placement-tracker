import { useEffect, useState } from "react";

function CompanyManager({ refreshKey }) {
    const [companies, setCompanies] = useState([]);
    const [editing, setEditing] = useState(null);
    const [message, setMessage] = useState("");

    const token = sessionStorage.getItem("token");

    useEffect(() => {
        const loadCompanies = async () => {
            try {
                const res = await fetch(
                    "http://localhost:5000/api/companies",
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
                );

                if (!res.ok) throw new Error();

                setCompanies(await res.json());
            } catch {
                setMessage("Failed to load companies");
            }
        };

        loadCompanies();
    }, [token, refreshKey]);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this company?")) return;

        try {
            const res = await fetch(
                `http://localhost:5000/api/companies/${id}`,
                {
                    method: "DELETE",
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message);
                return;
            }

            setCompanies(prev => prev.filter(c => c._id !== id));
            setMessage("Company deleted successfully");
        } catch {
            setMessage("Backend connection failed");
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(
                `http://localhost:5000/api/companies/${editing._id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: editing.name,
                        jobRole: editing.jobRole,
                        package: Number(editing.package),
                        deadline: editing.deadline
                    })
                }
            );

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message);
                return;
            }

            setCompanies(prev =>
                prev.map(c => c._id === data._id ? data : c)
            );

            setEditing(null);
            setMessage("Company updated successfully");
        } catch {
            setMessage("Backend connection failed");
        }
    };

    return (
        <section>
            <h2>Manage Companies</h2>
            <p>{message}</p>

            {editing && (
                <form className="company-form" onSubmit={handleUpdate}>
                    <input
                        value={editing.name}
                        onChange={e => setEditing({
                            ...editing, name: e.target.value
                        })}
                        required
                    />

                    <input
                        value={editing.jobRole}
                        onChange={e => setEditing({
                            ...editing, jobRole: e.target.value
                        })}
                        required
                    />

                    <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={editing.package}
                        onChange={e => setEditing({
                            ...editing, package: e.target.value
                        })}
                        required
                    />

                    <input
                        type="date"
                        value={editing.deadline.slice(0, 10)}
                        onChange={e => setEditing({
                            ...editing, deadline: e.target.value
                        })}
                        required
                    />

                    <button type="submit">Save Changes</button>
                    <button type="button" onClick={() => setEditing(null)}>
                        Cancel
                    </button>
                </form>
            )}

            <div className="company-list">
                {companies.map(company => (
                    <div className="company-card" key={company._id}>
                        <h3>{company.name}</h3>
                        <p>{company.jobRole}</p>
                        <p>{company.package} LPA</p>

                        <button onClick={() => setEditing(company)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(company._id)}>
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default CompanyManager;