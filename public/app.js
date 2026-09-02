const statusEl = document.getElementById("status");
const listEl = document.getElementById("task-list");
const emptyEl = document.getElementById("empty");
const formEl = document.getElementById("task-form");
const inputEl = document.getElementById("task-input");

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) throw new Error("bad status");
    const data = await res.json();
    statusEl.textContent = `API ${data.status}`;
    statusEl.classList.add("ok");
  } catch {
    statusEl.textContent = "API unavailable";
    statusEl.classList.add("error");
  }
}

function render(tasks) {
  listEl.innerHTML = "";
  emptyEl.classList.toggle("hidden", tasks.length > 0);

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " done" : ""}`;

    const title = document.createElement("span");
    title.className = "title";
    title.textContent = task.title;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = task.done ? "Undo" : "Done";
    toggle.addEventListener("click", () => toggleTask(task.id));

    li.append(title, toggle);
    listEl.append(li);
  }
}

async function loadTasks() {
  const res = await fetch("/api/tasks");
  render(await res.json());
}

async function toggleTask(id) {
  await fetch(`/api/tasks/${id}/toggle`, { method: "POST" });
  await loadTasks();
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = inputEl.value.trim();
  if (!title) return;

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

  inputEl.value = "";
  await loadTasks();
});

checkHealth();
loadTasks();
