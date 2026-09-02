const path = require("path");
const express = require("express");
const { TaskStore } = require("./tasks");

// Builds an Express app. A fresh store can be injected for tests.
function createApp(store = new TaskStore()) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.get("/api/tasks", (req, res) => {
    res.json(store.list());
  });

  app.post("/api/tasks", (req, res) => {
    try {
      const task = store.add(req.body && req.body.title);
      res.status(201).json(task);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/api/tasks/:id/toggle", (req, res) => {
    const id = Number.parseInt(req.params.id, 10);
    const task = store.toggle(id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  });

  app.use(express.static(path.join(__dirname, "..", "public")));

  return app;
}

module.exports = { createApp };
