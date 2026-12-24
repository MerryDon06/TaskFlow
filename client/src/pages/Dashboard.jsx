
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

const Dashboard = () => {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const [creating, setCreating] = useState(false);
  const [filters, setFilters] = useState({
  search: "",
  status: "",
  priority: "",
});

  const fetchTasks = async (params = {}) => {
  try {
    const response = await api.get("/tasks", { params });
    setTasks(response.data.tasks);

    if (Object.keys(params).length === 0) {
      setAllTasks(response.data.tasks);
    }

    setError("");
  } catch (err) {
    setError("Unable to load tasks.");
  } finally {
    setLoading(false);
  }
};

  // Update a task
  const handleUpdateTask = async (taskId, currentStatus) => {
    try {
      const nextStatus =
        currentStatus === "Pending"
          ? "In Progress"
          : currentStatus === "In Progress"
          ? "Completed"
          : "Pending";

      await api.patch(`/tasks/${taskId}`, {
        status: nextStatus,
      });

      await fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  // Delete a task
  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${taskId}`);
      setSuccess("Task deleted successfully!");
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };


  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setCreating(true);

    try {
      const taskData = {
        ...formData,
        dueDate: formData.dueDate || null,
      };

      await api.post("/tasks", taskData);

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
      });

      setSuccess("Task created successfully!");
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create task."
      );
    } finally {
      setCreating(false);
    }
  };

  const stats = {
    total: allTasks.length,
    pending: allTasks.filter((task) => task.status === "Pending").length,
    inProgress: allTasks.filter((task) => task.status === "In Progress").length,
    completed: allTasks.filter((task) => task.status === "Completed").length,
  };

  const completionPercentage =
  stats.total === 0
    ? 0
    : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>TaskFlow</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <section className="stats-container">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{stats.total}</p>
        </div>
        <div className="stat-card">
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{stats.inProgress}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p>{stats.completed}</p>
        </div>
      </section>
      <section className="progress-section">
  <div className="progress-heading">
    <h2>Overall Progress</h2>
    <span>{completionPercentage}% Completed</span>
  </div>

  <div className="progress-track">
    <div
      className="progress-fill"
      style={{ width: `${completionPercentage}%` }}
    ></div>
  </div>
</section>
      <section className="tasks-section">
        <h2>Create a New Task</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <p className="success-message">{success}</p>}

        <form className="task-form" onSubmit={handleCreateTask}>
          <label>Task Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
            minLength={2}
            maxLength={100}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your task"
            value={formData.description}
            onChange={handleChange}
            maxLength={500}
          />

          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />

          <button type="submit" disabled={creating}>
            {creating ? "Creating..." : "Create Task"}
          </button>
        </form>
      </section>

      <section className="tasks-section">
  <h2>My Tasks</h2>

  <div className="filter-container">
    <input
      type="text"
      placeholder="Search tasks by title..."
      value={filters.search}
      onChange={(e) =>
        setFilters({ ...filters, search: e.target.value })
      }
    />

    <select
      value={filters.status}
      onChange={(e) =>
        setFilters({ ...filters, status: e.target.value })
      }
    >
      <option value="">All Statuses</option>
      <option value="Pending">Pending</option>
      <option value="In Progress">In Progress</option>
      <option value="Completed">Completed</option>
    </select>

    <select
      value={filters.priority}
      onChange={(e) =>
        setFilters({ ...filters, priority: e.target.value })
      }
    >
      <option value="">All Priorities</option>
      <option value="Low">Low</option>
      <option value="Medium">Medium</option>
      <option value="High">High</option>
    </select>

    <button
      onClick={() => fetchTasks(filters)}
    >
      Apply Filters
    </button>

    <button
      onClick={() => {
        const emptyFilters = {
          search: "",
          status: "",
          priority: "",
        };

        setFilters(emptyFilters);
        fetchTasks();
      }}
    >
      Clear
    </button>
  </div>

        {loading && (
  <div className="empty-state">
    <p>Loading your tasks...</p>
  </div>
)}

{!loading && tasks.length === 0 && (
  <div className="empty-state">
    <h3>No tasks found</h3>
    <p>
      You haven't added any tasks here yet.
      Create a task or clear your filters to see your tasks.
    </p>
  </div>
)}

        <div className="task-list">
          {tasks.map((task) => (
            <div className="task-card" key={task._id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>

              <div className="task-details">
                <span>Status: {task.status}</span>
                <span>Priority: {task.priority}</span>
              </div>
              <div className="task-actions">
                <button
                onClick={() =>
                    handleUpdateTask(task._id, task.status)
                }
                >
                    Update Status
                </button>
                
                <button
                className="delete-button"
                onClick={() => handleDeleteTask(task._id)}
                >
                    Delete
                </button>
            </div>

              {task.dueDate && (
                <p>
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
