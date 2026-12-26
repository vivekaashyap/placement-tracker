import { useEffect, useState } from "react";

function AnalyticsDashboard({ onBack }) {
    const [analytics, setAnalytics] = useState(null);
    const [message, setMessage] = useState("Loading analytics...");

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const token = sessionStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:5000/api/analytics",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    setMessage("Analytics access failed");
                    return;
                }

                const data = await response.json();
                setAnalytics(data);
                setMessage("");

            } catch (error) {
                setMessage("Backend connection failed");
            }
        };

        fetchAnalytics();
    }, []);

    return (
        <div className="dashboard-page">
            <h1>Placement Analytics</h1>

            <button onClick={onBack}>
                Back to Admin
            </button>

            <p>{message}</p>

            {analytics && (
                <>
                    <h2>Overall Statistics</h2>

                    <div className="company-list">
                        <div className="company-card">
                            <h3>Total Applications</h3>
                            <p>{analytics.totalApplications}</p>
                        </div>

                        <div className="company-card">
                            <h3>Selected</h3>
                            <p>{analytics.statusCounts.Selected}</p>
                        </div>

                        <div className="company-card">
                            <h3>Rejected</h3>
                            <p>{analytics.statusCounts.Rejected}</p>
                        </div>

                        <div className="company-card">
                            <h3>Selection Rate</h3>
                            <p>{analytics.selectionRate}%</p>
                        </div>
                    </div>

                    <h2>Company Statistics</h2>

                    <div className="company-list">
                        {analytics.companyTrends.map((company, index) => (
                            <div className="company-card" key={index}>
                                <h3>{company.name}</h3>
                                <p>Applications: {company.applications}</p>
                                <p>Selected: {company.selected}</p>
                            </div>
                        ))}
                    </div>

                    <h2>Interview Round Statistics</h2>

                    <div className="company-list">
                        {analytics.roundStats.map((round, index) => (
                            <div className="company-card" key={index}>
                                <h3>{round.name}</h3>
                                <p>Passed: {round.passed}</p>
                                <p>Failed: {round.failed}</p>
                                <p>Pending: {round.pending}</p>
                                <p>Pass Rate: {round.passRate}%</p>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default AnalyticsDashboard;