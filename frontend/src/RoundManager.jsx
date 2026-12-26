import { useState } from "react";

function RoundManager({ application, onUpdated }) {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRoundSubmit = async (e, roundId = null) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const token = sessionStorage.getItem("token");

        const url = roundId
            ? `http://localhost:5000/api/applications/${application._id}/rounds/${roundId}`
            : `http://localhost:5000/api/applications/${application._id}/rounds`;

        const body = roundId
            ? {
                result: formData.get("result"),
                feedback: formData.get("feedback")
            }
            : {
                name: formData.get("name"),
                date: formData.get("date"),
                result: "Pending",
                feedback: ""
            };

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(url, {
                method: roundId ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Round save failed");
                return;
            }

            onUpdated(data);

            if (!roundId) {
                form.reset();
            }

            setMessage(
                roundId ? "Round updated" : "Round added"
            );

        } catch (error) {
            setMessage("Backend connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h4>Interview Rounds</h4>

            {application.rounds?.map(round => (
                <form
                    key={`${round._id}-${round.result}-${round.feedback}`}
                    onSubmit={e => handleRoundSubmit(e, round._id)}
                >
                    <p>
                        {round.name} — {new Date(round.date).toLocaleDateString()}
                    </p>

                    <select name="result" defaultValue={round.result}>
                        <option value="Pending">Pending</option>
                        <option value="Passed">Passed</option>
                        <option value="Failed">Failed</option>
                    </select>

                    <textarea
                        name="feedback"
                        defaultValue={round.feedback || ""}
                        placeholder="Round feedback"
                        maxLength={2000}
                    />

                    <button disabled={loading} type="submit">
                        Update Round
                    </button>
                </form>
            ))}

            <h4>Add New Round</h4>

            <form onSubmit={e => handleRoundSubmit(e)}>
                <input
                    name="name"
                    placeholder="Technical Round"
                    maxLength={100}
                    required
                />

                <input name="date" type="date" required />

                <button disabled={loading} type="submit">
                    Add Round
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default RoundManager;