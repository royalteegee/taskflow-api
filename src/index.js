const express = require("express");
const cors = require("cors");
const { projects, tasks } = require("./data/seed");
const projectsRouter = require("./routes/projects");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 4000;

// In-memory database (resets on server restart)
app.locals.db = {
  projects: [...projects],
  tasks: [...tasks],
};

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/projects", projectsRouter);
app.use("/tasks", tasksRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});