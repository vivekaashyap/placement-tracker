import { useState } from "react";

function AnswerFeedback({ question }) {
    const [answer, setAnswer] = useState("");
    const [feedback, setFeedback] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFeedback(null);
        setMessage("");

        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/answer-feedback",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ question, answer })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Feedback failed");
                return;
            }

            setFeedback(data.feedback);
        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <textarea
                    placeholder="Write your answer here"
                    value={answer}
                    onChange={e => setAnswer(e.target.value)}
                    maxLength={4000}
                    rows={5}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Analyzing..." : "Get Feedback"}
                </button>
            </form>

            <p>{message}</p>

            {feedback && (
                <div>
                    <h4>AI Feedback</h4>
                    <p>Correctness: {feedback.correctness}</p>
                    <p>Clarity: {feedback.clarity}</p>

                    <h4>Improvements</h4>
                    <ul>
                        {feedback.improvements.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>

                    <h4>Sample Answer</h4>
                    <p>{feedback.sampleAnswer}</p>
                </div>
            )}
        </div>
    );
}

export default AnswerFeedback;