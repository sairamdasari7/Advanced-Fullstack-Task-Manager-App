import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const addTask = async () => {
    if (!title.trim()) return;

    await API.post("/tasks", {
      title,
      completed: false
    });

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="card">
      <h2>User Dashboard</h2>

      <button onClick={logout}>Logout</button>

      <div style={{ marginTop: "20px" }}>
        <input
          value={title}
          placeholder="Enter task"
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      {loading ? (
  <p>Loading...</p>
) : tasks.length === 0 ? (
  <p>No tasks found</p>
) : (
  tasks.map((task) => (
    <div key={task._id} style={{ marginTop: "10px" }}>
      <span>{task.title}</span>
      <button onClick={() => deleteTask(task._id)}>
        Delete
      </button>
    </div>
  ))
)}
    </div>
  );
}