import { useState } from "react";
import { supabase } from "./supabase";

export default function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Employee");
    const [isNew, setIsNew] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        const { data, error } = isNew
            ? await supabase.auth.signUp({ email, password, options: { data: { role } } })
            : await supabase.auth.signInWithPassword({ email, password });
        if (error) return alert(error.message);
        onLogin({ email, role: data.user.user_metadata.role || "Employee" });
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
                    <h3>{isNew ? "Create account" : "Welcome back"}</h3>
                    <label>Work email
                        <input type="email" required value={email}
                               onChange={(e) => setEmail(e.target.value)} />
                    </label>
                    <label>Password
                        <input type="password" required minLength={6} value={password}
                               onChange={(e) => setPassword(e.target.value)} />
                    </label>
                    {isNew && (
                        <label>Role
                            <select value={role} onChange={(e) => setRole(e.target.value)}>
                                <option>Admin</option>
                                <option>Manager</option>
                                <option>Employee</option>
                            </select>
                        </label>
                    )}
                    <button>{isNew ? "Sign up" : "Sign in"}</button>
                    <button type="button" onClick={() => setIsNew(!isNew)}>
                        {isNew ? "I have an account" : "Create an account"}
                    </button>
                </form>
            </section>
        </div>
    );
}