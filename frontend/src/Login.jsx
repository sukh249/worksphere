import { useState } from "react";

export default function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Employee");

    function handleSubmit(e) {
        e.preventDefault();
        onLogin({ email, role });
    }

    return (
        <div className="login">
            <section className="brand">
                <h2>◆ WorkSphere</h2>
                <h1>Plan work.<br />Track progress.<br />Deliver together.</h1>
                <ul>
                    <li>✓ Projects and tasks in one place</li>
                    <li>✓ Fair sharing with workload view</li>
                    <li>✓ Spot blocked tasks early</li>
                </ul>
            </section>

            <section className="panel">
                <form onSubmit={handleSubmit}>
                    <h3>Welcome back</h3>
                    <p>Sign in to your workspace</p>

                    <label>Work email
                        <input type="email" placeholder="you@company.com" required
                               value={email} onChange={(e) => setEmail(e.target.value)} />
                    </label>
                    <label>Password
                        <input type="password" placeholder="••••••••" required
                               value={password} onChange={(e) => setPassword(e.target.value)} />
                    </label>
                    <label>Role
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option>Admin</option>
                            <option>Manager</option>
                            <option>Employee</option>
                        </select>
                    </label>

                    <button>Sign in</button>
                </form>
            </section>
        </div>
    );
}