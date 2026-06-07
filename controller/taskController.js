const asyncHandler = require("express-async-handler");
const Task = require("../model/task");
const Notification = require("../model/notification");

const createTask = asyncHandler(async (req, res) => {
  const { title, description, priority, dueDate, status } = req.body;

  if (!title || !priority || !dueDate || !status) {
    res.status(400);
    throw new Error("Title, priority, status, and dueDate are required");
  }

  const task = await Task.create({
    title,
    description,
    priority,
    dueDate,
    status,
    user: req.user._id,
  });

  await Notification.create({
    message: "A new task has been created successfully.",
    type: "Created",
    user: req.user._id,
    task: task._id,
  });

  res.status(201).json(task);
});

const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sortBy, order } = req.query;
  const filters = { user: req.user._id };

  if (status) filters.status = status;
  if (priority) filters.priority = priority;
  if (search) filters.title = { $regex: search, $options: "i" };

  let query = Task.find(filters);

  if (sortBy === "dueDate" || sortBy === "createdAt") {
    query = query.sort({ [sortBy]: order === "desc" ? -1 : 1 });
  } else {
    query = query.sort({ createdAt: -1 });
  }

  const tasks = await query;
  res.status(200).json(tasks);
});

const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  res.status(200).json(task);
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You are not authorized to update this task");
  }

  const { title, description, priority, dueDate, status } = req.body;
  const previousStatus = task.status;

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (priority !== undefined) task.priority = priority;
  if (dueDate !== undefined) task.dueDate = dueDate;
  if (status !== undefined) task.status = status;

  const updatedTask = await task.save();

  await Notification.create({
    message: "A task has been updated successfully.",
    type: "Updated",
    user: req.user._id,
    task: updatedTask._id,
  });

  if (status === "Completed" && previousStatus !== "Completed") {
    await Notification.create({
      message: "Task marked as completed.",
      type: "Completed",
      user: req.user._id,
      task: updatedTask._id,
    });
  }

  res.status(200).json(updatedTask);
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You are not authorized to delete this task");
  }

  await task.deleteOne();

  await Notification.create({
    message: "A task has been deleted.",
    type: "Deleted",
    user: req.user._id,
    task: req.params.id,
  });

  res.status(200).json({ message: "Task deleted successfully" });
});

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };
