import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import Register from "./Register";

function App() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [showRegister, setShowRegister] = useState(false);

    const [loggedIn, setLoggedIn] = useState(
        () => !!sessionStorage.getItem("token")
    );

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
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

            sessionStorage.setItem("token", data.token);
            setLoggedIn(true);

        } catch (error) {
            setMessage("Backend connection failed");
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        setLoggedIn(false);
        setMessage("");
        setPassword("");
    };

    if (loggedIn) {
        return <Dashboard onLogout={handleLogout} />;
    }

    if (showRegister) {
        return (
            <Register
                onBack={() => {
                    setShowRegister(false);
                    setMessage("");
                }}
            />
        );
    }

    return (
        <div className="login-page">
            <form className="login-card" onSubmit={handleLogin}>
                <h1>Placement Tracker</h1>
                <p>Login to your account</p>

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
                    required
                />

                <button type="submit">Login</button>

                <button
                    type="button"
                    onClick={() => setShowRegister(true)}
                >
                    Create Account
                </button>

                <p>{message}</p>
            </form>
        </div>
    );
}

export default App;