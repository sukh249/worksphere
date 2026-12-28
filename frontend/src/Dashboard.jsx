import { useEffect, useState } from "react";

const API = (import.meta.env.VITE_API_URL || "http://localhost:8080") + "/api/tasks";
const columns = [["TODO", "To Do"], ["IN_PROGRESS", "In Progress"], ["DONE", "Done"]];
const people = ["Priya", "Aman", "Riya"];
const menus = {
    Admin: ["Users", "Reports"],
    Manager: ["Board", "Team", "Reports"],
    Employee: ["My Tasks", "Reports"],
};

export default function Dashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState("");
    const [page, setPage] = useState(menus[user.role][0]);
    const [title, setTitle] = useState("");
    const [who, setWho] = useState(people[0]);
    const [users, setUsers] = useState([
        { name: "Neha", role: "Manager" }, { name: "Priya", role: "Employee" },
        { name: "Aman", role: "Employee" }, { name: "Riya", role: "Employee" },
    ]);

    async function load() {
        try {
            const res = await fetch(API);
            if (!res.ok) throw new Error();
            setTasks(await res.json());
            setError("");
        } catch {
            setError("Cannot reach the server. Is Spring Boot running?");
        }
    }
    useEffect(() => { load(); }, []);

    async function send(url, method, body) {
        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
            if (!res.ok) throw new Error();
            await load();
        } catch {
            setError("Could not save. Check the backend.");
        }
    }

    function addTask(e) {
        e.preventDefault();
        send(API, "POST", { title, assignee: who });
        setTitle("");
    }

    const update = (t, status, blockedReason = null) =>
        send(`${API}/${t.id}`, "PUT", { status, blockedReason });

    function block(t) {
        const reason = window.prompt("Why is this task blocked?");
        if (reason) update(t, t.status, reason);
    }

    // demo: the signed-in employee is Priya
    const mine = user.role === "Employee" ? tasks.filter((t) => t.assignee === "Priya") : tasks;
    const done = mine.filter((t) => t.status === "DONE").length;
    const openFor = (name) => tasks.filter((t) => t.assignee === name && t.status !== "DONE").length;

    return (
        <div className={`app ${user.role.toLowerCase()}`}>
            <aside>
                <h2>◆ WorkSphere</h2>
                {menus[user.role].map((m) => (
                    <a key={m} className={page === m ? "active" : ""} onClick={() => setPage(m)}>{m}</a>
                ))}
            </aside>

            <main>
                <header>
                    <div><h3>{user.role} Dashboard</h3><p>{user.email}</p></div>
                    <button onClick={onLogout}>Log out</button>
                </header>
                {error && <div className="error">{error}</div>}

                <div className="grid">
                    <div className="box">Open tasks<b>{mine.length - done}</b></div>
                    <div className="box">Completed<b>{done}</b></div>
                    <div className="box">Blocked<b>{mine.filter((t) => t.blockedReason).length}</b></div>
                </div>

                {page === "Board" && (
                    <form onSubmit={addTask}>
                        <input placeholder="New task title" required value={title}
                               onChange={(e) => setTitle(e.target.value)} />
                        <select value={who} onChange={(e) => setWho(e.target.value)}>
                            {people.map((p) => <option key={p} value={p}>{p} ({openFor(p)} open)</option>)}
                        </select>
                        <button>Assign task</button>
                    </form>
                )}

                {(page === "Board" || page === "My Tasks") && (
                    <div className="grid">
                        {columns.map(([key, label], i) => (
                            <div className="column" key={key}>
                                <h4>{label}</h4>
                                {mine.filter((t) => t.status === key).map((t) => (
                                    <div className="task" key={t.id}>
                                        <strong>{t.title}</strong>
                                        <p>{t.assignee}</p>
                                        {t.blockedReason && <span>Blocked: {t.blockedReason}</span>}
                                        <div className="actions">
                                            {i > 0 && <button onClick={() => update(t, columns[i - 1][0])}>← Back</button>}
                                            {i < 2 && <button onClick={() => update(t, columns[i + 1][0])}>Next →</button>}
                                            {key !== "DONE" && (t.blockedReason
                                                ? <button onClick={() => update(t, key)}>Unblock</button>
                                                : <button onClick={() => block(t)}>Block</button>)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {page === "Team" && (
                    <div className="box">
                        <h4>Team workload (open tasks)</h4>
                        {people.map((p) => (
                            <p key={p}>{p}: {openFor(p)}<progress value={openFor(p)} max={tasks.length || 1} /></p>
                        ))}
                    </div>
                )}

                {page === "Users" && (
                    <div className="box">
                        <h4>Manage roles (demo data)</h4>
                        {users.map((u) => (
                            <p key={u.name}>{u.name}{" "}
                                <select value={u.role} onChange={(e) => setUsers(
                                    users.map((x) => (x.name === u.name ? { ...x, role: e.target.value } : x)))}>
                                    <option>Admin</option><option>Manager</option><option>Employee</option>
                                </select>
                            </p>
                        ))}
                    </div>
                )}

                {page === "Reports" && (
                    <div className="box">
                        <h4>Progress by status</h4>
                        {columns.map(([key, label]) => {
                            const n = mine.filter((t) => t.status === key).length;
                            return <p key={key}>{label}: {n}<progress value={n} max={mine.length || 1} /></p>;
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}