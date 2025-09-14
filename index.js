const fs = require("fs");

const file = "tasks.json";

// Agar file nahi hai toh create kar do
if (!fs.existsSync(file)) {
  fs.writeFileSync(file, "[]");
}

// Task Add
function addTask(task) {
  const tasks = JSON.parse(fs.readFileSync(file));
  tasks.push({ task, done: false });
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));
  console.log("✅ Task added:", task);
}

// Task List
function listTasks() {
  const tasks = JSON.parse(fs.readFileSync(file));
  if (tasks.length === 0) {
    console.log("📂 No tasks yet!");
  } else {
    tasks.forEach((t, i) => {
      console.log(`${i + 1}. ${t.task} [${t.done ? "✔" : "✗"}]`);
    });
  }
}

// Task Remove
function removeTask(index) {
  let tasks = JSON.parse(fs.readFileSync(file));
  if (index < 1 || index > tasks.length) {
    console.log("❌ Invalid task number!");
    return;
  }
  const removed = tasks.splice(index - 1, 1);
  fs.writeFileSync(file, JSON.stringify(tasks, null, 2));
  console.log("🗑️ Removed:", removed[0].task);
}

// CLI arguments
const [,, command, ...args] = process.argv;

if (command === "add") {
  addTask(args.join(" "));
} else if (command === "list") {
  listTasks();
} else if (command === "remove") {
  removeTask(parseInt(args[0]));
} else {
  console.log("👉 Commands: add <task>, list, remove <taskNo>");
}
