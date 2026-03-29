const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  title: String,
  completed: Boolean,
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.models.Task || mongoose.model("Task", schema);