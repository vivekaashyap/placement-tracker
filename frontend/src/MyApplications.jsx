import { useEffect, useState } from "react";

function MyApplications({ onBack }) {
    const [applications, setApplications] = useState([]);
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const token = sessionStorage.getItem("token");

                const response = await fetch(
                    "http://localhost:5000/api/applications/my",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    setMessage("Failed to load applications");
                    return;
                }

                const data = await response.json();
                setApplications(data);
                setMessage(data.length === 0 ? "No applications yet" : "");

            } catch (error) {
                setMessage("Backend connection failed");
            }
        };

        fetchApplications();
    }, []);

    const handleWithdraw = async (id) => {
        if (!window.confirm("Withdraw this application?")) {
            return;
        }
    
        try {
            const token = sessionStorage.getItem("token");
    
            const response = await fetch(
                `http://localhost:5000/api/applications/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    
            const data = await response.json();
    
            if (!response.ok) {
                setMessage(data.message);
                return;
            }
    
            setApplications((prev) =>
                prev.filter((app) => app._id !== id)
            );
    
            setMessage("Application withdrawn successfully");
        } catch (error) {
            setMessage("Backend connection failed");
        }
    };


    return (
      <div className="dashboard-page">
        <h1>My Applications</h1>
        <button onClick={onBack}>Back to Dashboard</button>

        <p>{message}</p>

        <div className="company-list">
          {applications.map((app) => (
            <div className="company-card" key={app._id}>
              <h3>{app.company?.name || "Company unavailable"}</h3>
              <p>Role: {app.company?.jobRole}</p>
              <p>Status: {app.status}</p>
              <h4>Interview Rounds</h4>

              {!app.rounds?.length ? (
                <p>No interview rounds yet.</p>
              ) : (
                app.rounds.map((round) => (
                  <div key={round._id} className="round-card">
                    <p>Round: {round.name}</p>

                    <p>Date: {new Date(round.date).toLocaleDateString()}</p>

                    <p>Result: {round.result}</p>

                    <p>Feedback: {round.feedback || "No feedback yet"}</p>
                  </div>
                ))
              )}
              <button onClick={() => handleWithdraw(app._id)}>Withdraw</button>
            </div>
          ))}
        </div>
      </div>
    );
}

export default MyApplications;