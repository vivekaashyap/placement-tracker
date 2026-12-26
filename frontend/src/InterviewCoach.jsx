import { useState } from "react";
import AnswerFeedback from "./AnswerFeedback";

function InterviewCoach({ onBack }) {
    const [jobRole, setJobRole] = useState("");
    const [skillGaps, setSkillGaps] = useState("");
    const [questions, setQuestions] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleGenerate = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setQuestions([]);

        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/interview-coach/questions",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        jobRole,
                        skillGaps: skillGaps
                            .split(",")
                            .map(skill => skill.trim())
                            .filter(Boolean)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Generation failed");
                return;
            }

            setQuestions(data.questions);
        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-page">
            <h1>AI Interview Coach</h1>

            <button onClick={onBack}>Back</button>

            <form className="company-form" onSubmit={handleGenerate}>
                <input
                    placeholder="Job Role"
                    value={jobRole}
                    onChange={e => setJobRole(e.target.value)}
                    maxLength={100}
                    required
                />

                <input
                    placeholder="Skill gaps, e.g. MongoDB, Docker"
                    value={skillGaps}
                    onChange={e => setSkillGaps(e.target.value)}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Generating..." : "Generate Questions"}
                </button>
            </form>

            <p>{message}</p>

            {questions.map((item, index) => (
    <div className="company-card" key={index}>
        <h3>
            {index + 1}. {item.type.toUpperCase()}
        </h3>

        <p>{item.question}</p>

        <AnswerFeedback question={item.question} />
    </div>
))}
        </div>
    );
}

export default InterviewCoach;