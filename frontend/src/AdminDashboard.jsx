import { useEffect, useState } from "react";
import CompanyManager from "./CompanyManager";
import RoundManager from "./RoundManager";
import AnalyticsDashboard from "./AnalyticsDashboard";

function AdminDashboard({ onBack }) {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading...");
    const [refreshKey, setRefreshKey] = useState(0);
    const [showAnalytics, setShowAnalytics] = useState(false);

    const [company, setCompany] = useState({
        name: "",
        jobRole: "",
        package: "",
        deadline: ""
    });

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const token = sessionStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:5000/api/applications",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    setMessage("Admin access failed. Login again.");
                    return;
                }

                const data = await response.json();

                setApplications(data);
                setMessage(
                    data.length === 0 ? "No applications yet" : ""
                );

            } catch (error) {
                setMessage("Backend connection failed");
            }
        };

        fetchApplications();
    }, []);

    const handleStatusUpdate = async (id, status) => {
        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/api/applications/${id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ status })
                }
            );

            if (!response.ok) {
                setMessage("Status update failed");
                return;
            }

            setApplications(prev =>
                prev.map(app =>
                    app._id === id
                        ? { ...app, status }
                        : app
                )
            );

            setMessage("Status updated successfully");

        } catch (error) {
            setMessage("Backend connection failed");
        }
    };

    const handleAddCompany = async (e) => {
        e.preventDefault();

        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/companies",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        ...company,
                        package: Number(company.package)
                    })
                }
            );

            if (!response.ok) {
                setMessage("Company add failed");
                return;
            }

            setMessage("Company added successfully");
            setRefreshKey(prev => prev + 1);

            setCompany({
                name: "",
                jobRole: "",
                package: "",
                deadline: ""
            });

        } catch (error) {
            setMessage("Backend connection failed");
        }
    };

    const handleRoundUpdated = (updatedApp) => {
        setApplications(prev =>
            prev.map(app =>
                app._id === updatedApp._id
                    ? { ...app, rounds: updatedApp.rounds }
                    : app
            )
        );
    };
    if (showAnalytics) {
        return (
            <AnalyticsDashboard
                onBack={() => setShowAnalytics(false)}
            />
        );
    }

    return (
        <div className="dashboard-page">
            <h1>Admin Dashboard</h1>
            <button onClick={() => setShowAnalytics(true)}>
    View Analytics
</button>

            <button onClick={onBack}>
                Back to Dashboard
            </button>

            <h2>Add Company</h2>

            <form
                className="company-form"
                onSubmit={handleAddCompany}
            >
                <input
                    placeholder="Company Name"
                    value={company.name}
                    onChange={e =>
                        setCompany({
                            ...company,
                            name: e.target.value
                        })
                    }
                    required
                />

                <input
                    placeholder="Job Role"
                    value={company.jobRole}
                    onChange={e =>
                        setCompany({
                            ...company,
                            jobRole: e.target.value
                        })
                    }
                    required
                />

                <input
                    type="number"
                    placeholder="Package in LPA"
                    min="0"
                    step="0.1"
                    value={company.package}
                    onChange={e =>
                        setCompany({
                            ...company,
                            package: e.target.value
                        })
                    }
                    required
                />

                <input
                    type="date"
                    value={company.deadline}
                    onChange={e =>
                        setCompany({
                            ...company,
                            deadline: e.target.value
                        })
                    }
                    required
                />

                <button type="submit">
                    Add Company
                </button>
            </form>

            <CompanyManager refreshKey={refreshKey} />

            <h2>All Applications</h2>

            <p>{message}</p>

            <div className="company-list">
                {applications.map(app => (
                    <div
                        className="company-card"
                        key={app._id}
                    >
                        <h3>
                            {app.company?.name || "Company unavailable"}
                        </h3>

                        <p>
                            Student: {app.user?.email || "Unavailable"}
                        </p>

                        <p>Status: {app.status}</p>

                        <select
                            value={app.status}
                            onChange={e =>
                                handleStatusUpdate(
                                    app._id,
                                    e.target.value
                                )
                            }
                        >
                            <option value="Applied">Applied</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        {/* Interview Round Manager */}
                        <RoundManager
                            application={app}
                            onUpdated={handleRoundUpdated}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;