import { useEffect, useState } from "react";
import MyApplications from "./MyApplications";
import AdminDashboard from "./AdminDashboard";
import ResumeMatcher from "./ResumeMatcher";
import InterviewCoach from "./InterviewCoach";
import PreparationPlan from "./PreparationPlan";

function Dashboard({ onLogout }) {
  const [companies, setCompanies] = useState([]);
  const [message, setMessage] = useState("Loading...");
  const [showApplications, setShowApplications] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showMatcher, setShowMatcher] = useState(false);
  const [showInterviewCoach, setShowInterviewCoach] = useState(false);
  const [showPreparationPlan, setShowPreparationPlan] = useState(false);
  let isAdmin = false;

  try {
    const token = sessionStorage.getItem("token");
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");

    isAdmin = JSON.parse(atob(payload)).role === "admin";
  } catch (error) {
    isAdmin = false;
  }

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/companies", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          setMessage("Session expired. Please login again.");
          return;
        }

        if (!response.ok) {
          setMessage("Failed to load companies");
          return;
        }

        const data = await response.json();
        setCompanies(data);
        setMessage(data.length === 0 ? "No companies available" : "");
      } catch (error) {
        setMessage("Backend connection failed");
      }
    };

    fetchCompanies();
  }, []);

  const handleApply = async (companyId) => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ companyId }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setMessage("Application submitted successfully!");
    } catch (error) {
      setMessage("Backend connection failed");
    }
  };
  if (showApplications) {
    return <MyApplications onBack={() => setShowApplications(false)} />;
  }

  if (showAdmin) {
    return <AdminDashboard onBack={() => setShowAdmin(false)} />;
  }
  if (showMatcher) {
    return <ResumeMatcher onBack={() => setShowMatcher(false)} />;
  }

  if (showInterviewCoach) {
    return <InterviewCoach onBack={() => setShowInterviewCoach(false)} />;
  }
  if (showPreparationPlan) {
    return (
        <PreparationPlan
            onBack={() => setShowPreparationPlan(false)}
        />
    );
}

  return (
    <div className="dashboard-page">
      <h1>Placement Dashboard</h1>
      <button onClick={() => setShowInterviewCoach(true)}>
        AI Interview Coach
      </button>

      <button onClick={onLogout}>Logout</button>
      {isAdmin && (
        <button onClick={() => setShowAdmin(true)}>Admin Dashboard</button>
      )}

      <button onClick={() => setShowApplications(true)}>My Applications</button>
      {!isAdmin && (
        <button onClick={() => setShowMatcher(true)}>AI Resume Matcher</button>
      )}
      {!isAdmin && (
    <button onClick={() => setShowPreparationPlan(true)}>
        AI Preparation Plan
    </button>
)}

      <h2>Available Companies</h2>

      <p>{message}</p>

      <div className="company-list">
        {companies.map((company) => (
          <div className="company-card" key={company._id}>
            <h3>{company.name}</h3>
            <p>Role: {company.jobRole}</p>
            <p>Package: {company.package} LPA</p>
            <p>Deadline: {new Date(company.deadline).toLocaleDateString()}</p>

            <button onClick={() => handleApply(company._id)}>Apply</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
