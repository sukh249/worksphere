// sample data, typed by hand for now
const tasks = [
    { id: 1, title: "Design login page", who: "Priya", status: "To Do" },
    { id: 2, title: "Write API docs", who: "Aman", status: "To Do" },
    { id: 3, title: "Task API", who: "Priya", status: "In Progress", blocked: "Waiting for review" },
    { id: 4, title: "Database design", who: "Riya", status: "Done" },
];
const columns = ["To Do", "In Progress", "Done"];

export default function Dashboard({ user, onLogout }) {
    const open = tasks.filter((t) => t.status !== "Done");
    const people = [...new Set(tasks.map((t) => t.who))];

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
                    <div className="box">Open tasks<b>{open.length}</b></div>
                    <div className="box">Completed<b>{tasks.length - open.length}</b></div>
                    <div className="box">Blocked<b>{tasks.filter((t) => t.blocked).length}</b></div>
                </div>

                <div className="grid">
                    {columns.map((col) => (
                        <div className="column" key={col}>
                            <h4>{col}</h4>
                            {tasks.filter((t) => t.status === col).map((t) => (
                                <div className="task" key={t.id}>
                                    <strong>{t.title}</strong>
                                    <p>{t.who}</p>
                                    {t.blocked && <span>Blocked: {t.blocked}</span>}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {user.role !== "Employee" && (
                    <div className="box">
                        Team workload (open tasks)
                        {people.map((name) => (
                            <p key={name}>{name}: {open.filter((t) => t.who === name).length}</p>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}