const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

const VALID_STATUSES = ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"];
const VALID_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "URGENT"];

// GET /tasks?projectId=xxx
router.get("/", (req, res) => {
  const { db } = req.app.locals;
  const { projectId } = req.query;

  const tasks = projectId
    ? db.tasks.filter((t) => t.projectId === projectId)
    : db.tasks;

  res.json(tasks);
});

// GET /tasks/:id
router.get("/:id", (req, res) => {
  const { db } = req.app.locals;
  const task = db.tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// POST /tasks
router.post("/", (req, res) => {
  const { db } = req.app.locals;
  const { title, description, status, priority, dueDate, projectId } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }
  if (!projectId) {
    return res.status(400).json({ error: "projectId is required" });
  }

  const projectExists = db.projects.find((p) => p.id === projectId);
  if (!projectExists) {
    return res.status(404).json({ error: "Project not found" });
  }

  const task = {
    id: uuidv4(),
    title: title.trim(),
    description: description || null,
    status: VALID_STATUSES.includes(status) ? status : "TODO",
    priority: VALID_PRIORITIES.includes(priority) ? priority : "MEDIUM",
    projectId,
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.tasks.push(task);
  res.status(201).json(task);
});

// PATCH /tasks/:id
router.patch("/:id", (req, res) => {
  const { db } = req.app.locals;
  const index = db.tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  const { title, description, status, priority, dueDate } = req.body;
  const task = db.tasks[index];

  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description;
  if (status !== undefined && VALID_STATUSES.includes(status)) task.status = status;
  if (priority !== undefined && VALID_PRIORITIES.includes(priority)) task.priority = priority;
  if (dueDate !== undefined) task.dueDate = dueDate;
  task.updatedAt = new Date().toISOString();

  res.json(task);
});

// DELETE /tasks/:id
router.delete("/:id", (req, res) => {
  const { db } = req.app.locals;
  const index = db.tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  db.tasks.splice(index, 1);
  res.status(204).send();
});

module.exports = router;