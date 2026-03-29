const Task = require("../models/Task");

// ✅ Create Task
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      completed: req.body.completed || false,
      user: req.user.id
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get Tasks (ROLE-BASED LOGIC HERE 👇)
exports.getTasks = async (req, res) => {
  try {
    // 👑 Admin → get ALL tasks
    if (req.user.role === "admin") {
      const tasks = await Task.find().populate("user", "email");
      return res.json(tasks);
    }

    // 👤 Normal user → only their tasks
    const tasks = await Task.find({ user: req.user.id });
    res.json(tasks);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 👤 Only owner or admin can delete
    if (
      task.user.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await task.deleteOne();

    res.json({ message: "Task deleted" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};