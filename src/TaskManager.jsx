import { useState, Fragment } from "react";

/* ---------- 1. Data: 20+ tasks, each with a unique id ---------- */
const TASKS = [
  {
    id: 1,
    title: "Design login screen",
    description: "Wireframe and high-fidelity mockups for the sign-in flow.",
    status: "completed",
    priority: "high",
    assignedTo: "Ayesha Khan",
  },
  {
    id: 2,
    title: "Set up CI pipeline",
    description: "Run lint and tests on every pull request.",
    status: "in-progress",
    priority: "high",
    assignedTo: "Bilal Ahmed",
  },
  {
    id: 3,
    title: "Write API docs",
    description: "Document all REST endpoints with request examples.",
    status: "pending",
    priority: "medium",
    assignedTo: "Sara Malik",
  },
  {
    id: 4,
    title: "Fix navbar overflow",
    description: "Menu items overflow on screens under 360px.",
    status: "completed",
    priority: "low",
    assignedTo: "Usman Tariq",
  },
  {
    id: 5,
    title: "Database backup script",
    description: "Nightly backups with 14-day retention.",
    status: "in-progress",
    priority: "high",
    assignedTo: "Bilal Ahmed",
  },
  {
    id: 6,
    title: "User onboarding emails",
    description: "Draft a three-email welcome sequence.",
    status: "pending",
    priority: "low",
    assignedTo: "Hina Raza",
  },
  {
    id: 7,
    title: "Payment gateway review",
    description: "Audit error handling for failed transactions.",
    status: "pending",
    priority: "high",
    assignedTo: "Ayesha Khan",
  },
  {
    id: 8,
    title: "Accessibility audit",
    description: "Check contrast, focus order and ARIA labels.",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Sara Malik",
  },
  {
    id: 9,
    title: "Update dependencies",
    description: "Upgrade packages with security advisories.",
    status: "completed",
    priority: "medium",
    assignedTo: "Usman Tariq",
  },
  {
    id: 10,
    title: "Dark mode palette",
    description: "Define colour tokens for the dark theme.",
    status: "pending",
    priority: "low",
    assignedTo: "Hina Raza",
  },
  {
    id: 11,
    title: "Search autocomplete",
    description: "Debounced suggestions in the product search box.",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Ali Hassan",
  },
  {
    id: 12,
    title: "Migrate image storage",
    description: "Move uploads to the new object store.",
    status: "pending",
    priority: "high",
    assignedTo: "Bilal Ahmed",
  },
  {
    id: 13,
    title: "Customer survey form",
    description: "Five-question satisfaction survey.",
    status: "completed",
    priority: "low",
    assignedTo: "Hina Raza",
  },
  {
    id: 14,
    title: "Refactor auth middleware",
    description: "Split token parsing from permission checks.",
    status: "in-progress",
    priority: "high",
    assignedTo: "Ali Hassan",
  },
  {
    id: 15,
    title: "Write unit tests",
    description: "Cover the cart reducer and price helpers.",
    status: "pending",
    priority: "medium",
    assignedTo: "Usman Tariq",
  },
  {
    id: 16,
    title: "Landing page copy",
    description: "Rewrite hero text and feature descriptions.",
    status: "completed",
    priority: "medium",
    assignedTo: "Sara Malik",
  },
  {
    id: 17,
    title: "Performance profiling",
    description: "Find slow renders on the dashboard route.",
    status: "pending",
    priority: "medium",
    assignedTo: "Ali Hassan",
  },
  {
    id: 18,
    title: "Set up error monitoring",
    description: "Connect the app to an error tracking service.",
    status: "completed",
    priority: "high",
    assignedTo: "Bilal Ahmed",
  },
  {
    id: 19,
    title: "Archive old tickets",
    description: "Close tickets inactive for over 90 days.",
    status: "pending",
    priority: "low",
    assignedTo: "Ayesha Khan",
  },
  {
    id: 20,
    title: "Mobile layout QA",
    description: "Test the checkout flow on three phone sizes.",
    status: "in-progress",
    priority: "medium",
    assignedTo: "Hina Raza",
  },
  {
    id: 21,
    title: "Rotate API keys",
    description: "Replace production keys and update secrets.",
    status: "pending",
    priority: "high",
    assignedTo: "Usman Tariq",
  },
];

const STATUS_LABELS = {
  pending: "Pending",
  "in-progress": "In progress",
  completed: "Completed",
};

const FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

/* ---------- 2. Small reusable components ---------- */
function PriorityBadge({ priority }) {
  const icons = { high: "▲▲▲", medium: "▲▲", low: "▲" };

  return (
    <span
      className={`badge priority-${priority}`}
      aria-label={`${priority} priority`}
    >
      {icons[priority]} {priority}
    </span>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`badge status-${status}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

/* Conditional rendering by priority: different content per level */
function PriorityNote({ priority, status }) {
  if (status === "completed") {
    return null;
  }

  if (priority === "high") {
    return <p className="note note-high">Urgent: needs attention today.</p>;
  }

  if (priority === "medium") {
    return <p className="note note-medium">Schedule this week.</p>;
  }

  return <p className="note note-low">Can wait until the backlog clears.</p>;
}

function TaskCard({ task, isAdmin }) {
  const [open, setOpen] = useState(false);

  // Dynamic CSS classes
  const cardClass = `task-card border-${task.status} ${
    task.status === "completed" ? "is-done" : ""
  }`;

  return (
    <li className={cardClass}>
      <div className="task-head">
        <h3>{task.title}</h3>
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="task-meta">
        <StatusBadge status={task.status} />
        <span className="assignee">
          <span className="avatar">{task.assignedTo.charAt(0)}</span>
          {task.assignedTo}
        </span>
      </div>

      {/* Conditional display of details */}
      {open && (
        <Fragment>
          <p className="desc">{task.description}</p>
          <PriorityNote priority={task.priority} status={task.status} />
        </Fragment>
      )}

      <div className="task-actions">
        <button
          className="link-btn"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Hide details" : "Show details"}
        </button>

        {/* Role-based rendering */}
        {isAdmin && <button className="link-btn danger">Delete</button>}
      </div>
    </li>
  );
}

function EmptyState({ filter, onReset }) {
  return (
    <div className="empty">
      <div className="empty-icon" aria-hidden="true">
        ☐
      </div>
      <h3>No tasks to show</h3>
      <p>
        {filter === "all"
          ? "There are no tasks yet. Add one to get started."
          : `No tasks are marked "${STATUS_LABELS[filter]}".`}
      </p>
      {filter !== "all" && (
        <button className="btn" onClick={onReset}>
          Show all tasks
        </button>
      )}
    </div>
  );
}

/* ---------- 3. Main component ---------- */
export default function TaskManager() {
  const [tasks] = useState(TASKS);
  const [filter, setFilter] = useState("all");
  const [role, setRole] = useState("member");

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const pendingCount = tasks.filter((t) => t.status !== "completed").length;

  const visibleTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <>
      <style>{CSS}</style>

      <div className="app">
        <header className="top">
          <div>
            <h1>Team tasks</h1>
            <p className="sub">Track what is done and what still needs work.</p>
          </div>

          <label className="role">
            Role
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </label>
        </header>

        <section className="stats" aria-label="Task counts">
          <div className="stat">
            <strong>{tasks.length}</strong>
            <span>Total</span>
          </div>
          <div className="stat stat-done">
            <strong>{completedCount}</strong>
            <span>Completed</span>
          </div>
          <div className="stat stat-pending">
            <strong>{pendingCount}</strong>
            <span>Pending</span>
          </div>
        </section>

        <div className="filters" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              className={`chip ${filter === f.value ? "chip-active" : ""}`}
              onClick={() => setFilter(f.value)}
              aria-pressed={filter === f.value}
            >
              {f.label}
            </button>
          ))}
        </div>

        <p className="count">
          Showing {visibleTasks.length} of {tasks.length} tasks
        </p>

        {visibleTasks.length > 0 ? (
          <ul className="grid">
            {visibleTasks.map((task) => (
              <TaskCard key={task.id} task={task} isAdmin={role === "admin"} />
            ))}
          </ul>
        ) : (
          <EmptyState filter={filter} onReset={() => setFilter("all")} />
        )}
      </div>
    </>
  );
}

/* ---------- 4. Styles (responsive) ---------- */
const CSS = `
  :root {
    --ink: #1d2433;
    --muted: #5d667a;
    --line: #dfe3ec;
    --bg: #f5f6fa;
    --card: #fff;
    --high: #c62f3e;
    --med: #b9770e;
    --low: #2c7a5b;
    --accent: #2f4bd0;
  }

  * {
    box-sizing: border-box;
  }

  .app {
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    color: var(--ink);
    background: var(--bg);
    min-height: 100vh;
    padding: 1.25rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  /* Header */
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
  }

  h1 {
    margin: 0;
    font-size: 1.75rem;
  }

  .sub {
    margin: 0.25rem 0 0;
    color: var(--muted);
  }

  .role {
    display: flex;
    flex-direction: column;
    font-size: 0.8rem;
    color: var(--muted);
    gap: 0.25rem;
  }

  .role select {
    padding: 0.4rem 0.6rem;
    border: 1px solid var(--line);
    border-radius: 6px;
    font-size: 0.9rem;
  }

  /* Stats */
  .stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .stat {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 0.75rem 1rem;
    display: flex;
    flex-direction: column;
  }

  .stat strong {
    font-size: 1.6rem;
  }

  .stat span {
    color: var(--muted);
    font-size: 0.85rem;
  }

  .stat-done strong {
    color: var(--low);
  }

  .stat-pending strong {
    color: var(--med);
  }

  /* Filters */
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .chip {
    border: 1px solid var(--line);
    background: var(--card);
    padding: 0.45rem 0.9rem;
    border-radius: 999px;
    cursor: pointer;
    font-size: 0.9rem;
    color: var(--ink);
  }

  .chip-active {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }

  .chip:focus-visible,
  .btn:focus-visible,
  .link-btn:focus-visible,
  .role select:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .count {
    color: var(--muted);
    font-size: 0.85rem;
    margin: 0.9rem 0;
  }

  /* Task grid */
  .grid {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  @media (min-width: 620px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 960px) {
    .grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  /* Task card */
  .task-card {
    background: var(--card);
    border: 1px solid var(--line);
    border-left-width: 5px;
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .border-pending {
    border-left-color: var(--med);
  }

  .border-in-progress {
    border-left-color: var(--accent);
  }

  .border-completed {
    border-left-color: var(--low);
  }

  .is-done h3 {
    text-decoration: line-through;
    color: var(--muted);
  }

  .task-head {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
    align-items: flex-start;
  }

  .task-head h3 {
    margin: 0;
    font-size: 1.02rem;
  }

  .task-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }

  /* Badges */
  .badge {
    font-size: 0.75rem;
    padding: 0.2rem 0.55rem;
    border-radius: 999px;
    white-space: nowrap;
    font-weight: 600;
  }

  .priority-high {
    background: #fde8ea;
    color: var(--high);
  }

  .priority-medium {
    background: #fcf0dc;
    color: var(--med);
  }

  .priority-low {
    background: #e1f3ea;
    color: var(--low);
  }

  .status-pending {
    background: #fcf0dc;
    color: var(--med);
  }

  .status-in-progress {
    background: #e4e9fb;
    color: var(--accent);
  }

  .status-completed {
    background: #e1f3ea;
    color: var(--low);
  }

  /* Assignee */
  .assignee {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.85rem;
    color: var(--muted);
  }

  .avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--ink);
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 0.75rem;
  }

  /* Details */
  .desc {
    margin: 0;
    font-size: 0.9rem;
    color: var(--muted);
    line-height: 1.5;
  }

  .note {
    margin: 0;
    font-size: 0.82rem;
    padding: 0.4rem 0.6rem;
    border-radius: 6px;
  }

  .note-high {
    background: #fde8ea;
    color: var(--high);
  }

  .note-medium {
    background: #fcf0dc;
    color: var(--med);
  }

  .note-low {
    background: #e1f3ea;
    color: var(--low);
  }

  /* Actions */
  .task-actions {
    display: flex;
    gap: 1rem;
    margin-top: auto;
  }

  .link-btn {
    background: none;
    border: 0;
    padding: 0;
    color: var(--accent);
    cursor: pointer;
    font-size: 0.85rem;
  }

  .link-btn.danger {
    color: var(--high);
  }

  /* Empty state */
  .empty {
    text-align: center;
    background: var(--card);
    border: 1px dashed var(--line);
    border-radius: 8px;
    padding: 2.5rem 1rem;
  }

  .empty-icon {
    font-size: 2.5rem;
    color: var(--muted);
  }

  .empty h3 {
    margin: 0.5rem 0 0.25rem;
  }

  .empty p {
    margin: 0 0 1rem;
    color: var(--muted);
  }

  .btn {
    background: var(--accent);
    color: #fff;
    border: 0;
    padding: 0.55rem 1.1rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.9rem;
  }

  /* Small screens */
  @media (max-width: 480px) {
    .app {
      padding: 0.9rem;
    }

    h1 {
      font-size: 1.4rem;
    }

    .stat strong {
      font-size: 1.3rem;
    }
  }
`;