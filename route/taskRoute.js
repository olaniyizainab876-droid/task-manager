const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require("../controller/taskController");

const router = express.Router();

router.post("/create-task", protect, createTask);
router.get("/get-tasks", protect, getTasks);
router.get("/get-task/:id", protect, getTask);
router.put("/update-task/:id", protect, updateTask);
router.delete("/delete-task/:id", protect, deleteTask);

module.exports = router;
