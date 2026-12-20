import { useState } from "react";

function Register({ onBack }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            setMessage("Registration successful! Ab login karo.");
        } catch (error) {
            setMessage("Backend connection failed");
        }
    };

    return (
        <div className="login-page">
            <form className="login-card" onSubmit={handleRegister}>
                <h1>Create Account</h1>
                <p>Student Registration</p>

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={8}
                    required
                />

                <button type="submit">Register</button>

                <p>{message}</p>

                <button type="button" onClick={onBack}>
                    Back to Login
                </button>
            </form>
        </div>
    );
}

export default Register;