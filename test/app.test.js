const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const { createApp } = require("../src/app");

test("GET /api/health returns ok", async () => {
  const app = createApp();
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

test("GET /api/tasks starts empty", async () => {
  const app = createApp();
  const res = await request(app).get("/api/tasks");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, []);
});

test("POST /api/tasks creates a task", async () => {
  const app = createApp();
  const res = await request(app).post("/api/tasks").send({ title: "Write docs" });
  assert.equal(res.status, 201);
  assert.equal(res.body.title, "Write docs");
  assert.equal(res.body.done, false);
  assert.equal(res.body.id, 1);
});

test("POST /api/tasks rejects an empty title", async () => {
  const app = createApp();
  const res = await request(app).post("/api/tasks").send({ title: "  " });
  assert.equal(res.status, 400);
  assert.ok(res.body.error);
});

test("POST /api/tasks/:id/toggle flips done state", async () => {
  const app = createApp();
  await request(app).post("/api/tasks").send({ title: "Ship it" });

  const toggled = await request(app).post("/api/tasks/1/toggle");
  assert.equal(toggled.status, 200);
  assert.equal(toggled.body.done, true);

  const toggledBack = await request(app).post("/api/tasks/1/toggle");
  assert.equal(toggledBack.body.done, false);
});

test("POST /api/tasks/:id/toggle returns 404 for missing task", async () => {
  const app = createApp();
  const res = await request(app).post("/api/tasks/999/toggle");
  assert.equal(res.status, 404);
});
