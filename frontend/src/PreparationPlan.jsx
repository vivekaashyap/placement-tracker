import { useEffect, useState } from "react";

function PreparationPlan({ onBack }) {
    const [plan, setPlan] = useState(null);
    const [skillGaps, setSkillGaps] = useState("");
    const [message, setMessage] = useState("Loading...");
    const [loading, setLoading] = useState(false);

    const token = sessionStorage.getItem("token");
    const url = "http://localhost:5000/api/preparation-plan";

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const response = await fetch(url, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.status === 404) {
                    setMessage("No preparation plan yet.");
                    return;
                }

                if (!response.ok) {
                    setMessage("Failed to load plan");
                    return;
                }

                const data = await response.json();
                setPlan(data);
                setMessage("");
            } catch (error) {
                setMessage("Backend connection failed");
            }
        };

        fetchPlan();
    }, [token, url]);

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    skillGaps: skillGaps
                        .split(",")
                        .map(skill => skill.trim())
                        .filter(Boolean)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Generation failed");
                return;
            }

            setPlan(data);
            setMessage("Plan generated successfully");
        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    const handleComplete = async (taskId, completed) => {
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(`${url}/tasks/${taskId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ completed })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Update failed");
                return;
            }

            setPlan(data);
            setMessage("Task updated");
        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    const completedCount = plan
        ? plan.tasks.filter(task => task.completed).length
        : 0;

    return (
        <div className="dashboard-page">
            <h1>AI Preparation Plan</h1>

            <button onClick={onBack}>Back to Dashboard</button>

            <p>{message}</p>

            {!plan && message !== "Loading..." && (
                <form className="company-form" onSubmit={handleGenerate}>
                    <input
                        placeholder="MongoDB, Docker"
                        value={skillGaps}
                        onChange={e => setSkillGaps(e.target.value)}
                        required
                    />

                    <button disabled={loading} type="submit">
                        {loading ? "Generating..." : "Generate Plan"}
                    </button>
                </form>
            )}

            {plan && (
                <>
                    <h2>Learning Progress</h2>
                    <p>{completedCount} / {plan.tasks.length} tasks completed</p>

                    <div className="company-list">
                        {plan.tasks.map(task => (
                            <div className="company-card" key={task._id}>
                                <h3>{task.title}</h3>
                                <p>Skill: {task.skill}</p>
                                <p>{task.description}</p>

                                <label>
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        disabled={loading}
                                        onChange={e =>
                                            handleComplete(task._id, e.target.checked)
                                        }
                                    />
                                    Completed
                                </label>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default PreparationPlan;