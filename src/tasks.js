// Simple in-memory task store. Kept intentionally minimal so the app is
// runnable end to end without an external database.
class TaskStore {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }

  list() {
    return this.tasks;
  }

  add(title) {
    const trimmed = typeof title === "string" ? title.trim() : "";
    if (!trimmed) {
      throw new Error("Task title is required");
    }
    const task = { id: this.nextId++, title: trimmed, done: false };
    this.tasks.push(task);
    return task;
  }

  toggle(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      return null;
    }
    task.done = !task.done;
    return task;
  }
}

module.exports = { TaskStore };
