// sample data, typed by hand for now
const tasks = [
    { id: 1, title: "Design login page", who: "Priya", status: "To Do" },
    { id: 2, title: "Write API docs", who: "Aman", status: "To Do" },
    { id: 3, title: "Task API", who: "Priya", status: "In Progress", blocked: "Waiting for review" },
    { id: 4, title: "Database design", who: "Riya", status: "Done" },
];
const users = [["Neha", "Manager"], ["Priya", "Employee"], ["Aman", "Employee"], ["Riya", "Employee"]];
const columns = ["To Do", "In Progress", "Done"];

export default function Dashboard({ user, onLogout }) {
    const isAdmin = user.role === "Admin";
    // demo: the signed-in employee is Priya
    const visible = user.role === "Employee" ? tasks.filter((t) => t.who === "Priya") : tasks;
    const open = visible.filter((t) => t.status !== "Done");
    const stats = isAdmin
        ? [["Users", users.length], ["Projects", 1], ["Open tasks", open.length]]
        : [["Open tasks", open.length], ["Completed", visible.length - open.length],
            ["Blocked", visible.filter((t) => t.blocked).length]];

    return (
        <div className="app">
            <aside>
                <h2>◆ WorkSphere</h2>
                <a className="active">Dashboard</a>
                <a>Projects</a><a>Team</a><a>Tasks</a><a>Reports</a>
            </aside>

            <main>
                <header>
                    <div>
                        <h3>{user.role} Dashboard</h3>
                        <p>{user.email}</p>
                    </div>
                    <button onClick={onLogout}>Log out</button>
                </header>

                <div className="grid">
                    {stats.map(([label, value]) => (
                        <div className="box" key={label}>{label}<b>{value}</b></div>
                    ))}
                </div>

                {isAdmin ? (
                    <div className="box">
                        <h4>Users and roles</h4>
                        <table>
                            <tbody>
                            {users.map(([name, role]) => (
                                <tr key={name}><td>{name}</td><td>{role}</td></tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="grid">
                        {columns.map((col) => (
                            <div className="column" key={col}>
                                <h4>{col}</h4>
                                {visible.filter((t) => t.status === col).map((t) => (
                                    <div className="task" key={t.id}>
                                        <strong>{t.title}</strong>
                                        <p>{t.who}</p>
                                        {t.blocked && <span>Blocked: {t.blocked}</span>}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {user.role === "Manager" && (
                    <div className="box">
                        <h4>Team workload (open tasks)</h4>
                        {[...new Set(tasks.map((t) => t.who))].map((name) => (
                            <p key={name}>{name}: {open.filter((t) => t.who === name).length}</p>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}