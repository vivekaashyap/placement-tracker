import { useState } from "react";

function ResumeMatcher({ onBack }) {
    const [resumeText, setResumeText] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [consent, setConsent] = useState(false);
    const [result, setResult] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleMatch = async (e) => {
        e.preventDefault();

        if (!consent) return;

        setLoading(true);
        setMessage("");
        setResult(null);

        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/resume/match",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        resumeText,
                        jobDescription,
                        consent
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Matching failed");
                return;
            }

            setResult(data);

        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page">
            <h1>AI Resume Matcher</h1>

            <button onClick={onBack}>Back to Dashboard</button>

            <p>Use skill-related text only. Remove personal details.</p>

            <form className="company-form" onSubmit={handleMatch}>
                <label>Resume Text</label>
                <textarea
                    value={resumeText}
                    onChange={e => setResumeText(e.target.value)}
                    maxLength={12000}
                    rows={6}
                    required
                />

                <label>Job Description</label>
                <textarea
                    value={jobDescription}
                    onChange={e => setJobDescription(e.target.value)}
                    maxLength={12000}
                    rows={6}
                    required
                />

                <label>
                    <input
                        type="checkbox"
                        checked={consent}
                        onChange={e => setConsent(e.target.checked)}
                        required
                    />
                    {" "}I consent to processing this text with local AI.
                </label>

                <button type="submit" disabled={loading || !consent}>
                    {loading ? "Analyzing..." : "Check Match"}
                </button>
            </form>

            <p>{message}</p>

            {result && (
                <section>
                    <h2>
                        Skill Match Score: {result.score == null
                            ? "Unavailable"
                            : `${result.score}%`}
                    </h2>

                    <h3>Matched Skills</h3>
                    {result.matchedSkills.map(skill => (
                        <div className="company-card" key={skill.name}>
                            <strong>{skill.name}</strong>
                            <p>Resume: {skill.resumeEvidence}</p>
                            <p>JD: {skill.jobEvidence}</p>
                        </div>
                    ))}

                    <h3>Missing Skills</h3>
                    {result.missingSkills.map(skill => (
                        <div className="company-card" key={skill.name}>
                            <strong>{skill.name}</strong>
                            <p>JD: {skill.jobEvidence}</p>
                        </div>
                    ))}
                </section>
            )}
        </div>
    );
}

export default ResumeMatcher;