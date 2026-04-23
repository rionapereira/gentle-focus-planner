const themeToggle = document.getElementById("themeToggle");
const passwordToggle = document.getElementById("passwordToggle");
const passwordInput = document.getElementById("password");
const loginForm = document.getElementById("loginForm");
const hero = document.querySelector(".hero");
const dashboard = document.getElementById("dashboard");
const dashboardName = document.getElementById("dashboardName");
const todayDate = document.getElementById("todayDate");
const dashboardTheme = document.getElementById("dashboardTheme");
const themeLabel = document.getElementById("themeLabel");
const logoutBtn = document.getElementById("logoutBtn");
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskTotal = document.getElementById("taskTotal");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");
const filterButtons = document.querySelectorAll(".filter");

let currentFilter = "all";
let tasks = [
  { id: 1, title: "Read a chapter", completed: true, time: "Added 6:53 AM" },
  { id: 2, title: "Walk for 20 minutes", completed: true, time: "Added 6:53 AM" },
];

const updateThemeLabel = () => {
  themeLabel.textContent = document.body.classList.contains("dark") ? "Dark" : "Light";
};

const formatDate = () => {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
};

const renderTasks = () => {
  const visibleTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  taskList.innerHTML = visibleTasks.map((task) => `
    <article class="task-item ${task.completed ? "completed" : ""}" data-id="${task.id}">
      <button class="task-check" type="button">${task.completed ? "✓" : ""}</button>
      <div>
        <p class="task-title">${task.title}</p>
        <span class="task-meta">${task.time}</span>
      </div>
      <button class="delete-btn" type="button">🗑</button>
    </article>
  `).join("");

  const active = tasks.filter((task) => !task.completed).length;
  const completed = tasks.filter((task) => task.completed).length;

  activeCount.textContent = String(active);
  completedCount.textContent = String(completed);
  taskTotal.textContent = `${visibleTasks.length} task${visibleTasks.length === 1 ? "" : "s"}`;
};

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateThemeLabel();
});

passwordToggle.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  passwordToggle.textContent = isHidden ? "Hide" : "Show";
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const submitButton = loginForm.querySelector(".submit-btn");
  const nameInput = document.getElementById("name");

  submitButton.textContent = "Entering your planner...";
  submitButton.disabled = true;

  window.setTimeout(() => {
    submitButton.textContent = "Step into your planner →";
    submitButton.disabled = false;

    dashboardName.textContent = nameInput.value.trim() || "Aria";
    todayDate.textContent = formatDate();
    hero.classList.add("hidden");
    dashboard.classList.remove("hidden");
    renderTasks();
  }, 900);
});

dashboardTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateThemeLabel();
});

logoutBtn.addEventListener("click", () => {
  dashboard.classList.add("hidden");
  hero.classList.remove("hidden");
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = taskInput.value.trim();
  if (!value) return;

  const now = new Date();
  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
  });

  tasks.unshift({
    id: Date.now(),
    title: value,
    completed: false,
    time: `Added ${time}`
  });

  taskInput.value = "";
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (event.target.classList.contains("task-check")) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
  }

  if (event.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

updateThemeLabel();
