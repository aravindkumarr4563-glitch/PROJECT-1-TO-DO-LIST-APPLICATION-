const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load saved tasks
window.onload = () => {
    tasks.forEach(task => createTask(task.text, task.done));
};

// Add button
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    const taskObj = { text: text, done: false };
    tasks.push(taskObj);
    saveTasks();

    createTask(text, false);
    taskInput.value = "";
});

function createTask(text, done) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    if (done) span.classList.add("done");

    const actions = document.createElement("div");
    actions.className = "actions";

    // Done button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.onclick = () => {
        span.classList.toggle("done");
        updateTasksFromUI();
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
        li.remove();
        updateTasksFromUI();
    };

    actions.appendChild(doneBtn);
    actions.appendChild(delBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTasksFromUI() {
    const allLi = document.querySelectorAll("#taskList li");
    tasks = [];

    allLi.forEach(li => {
        const text = li.querySelector("span").textContent;
        const done = li.querySelector("span").classList.contains("done");
        tasks.push({ text, done });
    });

    saveTasks();
}