const express = require("express");
const { v4: uuidv4 } = require("uuid");
const router = express.Router();

// GET /projects
router.get("/", (req, res) => {
  const { db } = req.app.locals;
  res.json(db.projects);
});

// GET /projects/:id
router.get("/:id", (req, res) => {
  const { db } = req.app.locals;
  const project = db.projects.find((p) => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

// POST /projects
router.post("/", (req, res) => {
  const { db } = req.app.locals;
  const { name, description } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({ error: "Name is required" });
  }

  const project = {
    id: uuidv4(),
    name: name.trim(),
    description: description || null,
    status: "ACTIVE",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.projects.push(project);
  res.status(201).json(project);
});

// PATCH /projects/:id
router.patch("/:id", (req, res) => {
  const { db } = req.app.locals;
  const index = db.projects.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Project not found" });

  const { name, description, status } = req.body;
  const project = db.projects[index];

  if (name !== undefined) project.name = name.trim();
  if (description !== undefined) project.description = description;
  if (status !== undefined) project.status = status;
  project.updatedAt = new Date().toISOString();

  res.json(project);
});

// DELETE /projects/:id
router.delete("/:id", (req, res) => {
  const { db } = req.app.locals;
  const index = db.projects.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Project not found" });

  db.projects.splice(index, 1);
  // Also delete associated tasks
  db.tasks = db.tasks.filter((t) => t.projectId !== req.params.id);

  res.status(204).send();
});

module.exports = router;