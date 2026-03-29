import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchAllTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  useEffect(() => {
    fetchAllTasks();
  }, []);

  return (
    <div className="card">
      <h2>Admin Dashboard</h2>

      <button onClick={logout}>Logout</button>

      {loading ? (
  <p>Loading tasks...</p>
) : tasks.length === 0 ? (
  <p>No tasks available</p>
) : (
  tasks.map((task) => (
    <div key={task._id}>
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