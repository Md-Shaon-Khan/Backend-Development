
const form = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");

// GET: Load tasks
async function loadTasks() {
    const response = await fetch("/api/tasks");
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;

        const button = document.createElement("button");
        button.textContent = "Delete";

        button.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(span, button);
        taskList.appendChild(li);
    });
}

// POST: Add task
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: taskTitle.value
        })
    });

    const result = await response.json();

    message.textContent = result.message;

    if (response.ok) {
        form.reset();
        loadTasks();
    }
});

// DELETE: Delete task
async function deleteTask(id) {
    const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
    });

    const result = await response.json();

    message.textContent = result.message;

    if (response.ok) {
        loadTasks();
    }
}

// Initial loading
loadTasks();