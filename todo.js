document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");
    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    // Save tasks to localStorage
    const saveTasks = () => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };
    // Render all tasks
    const renderTasks = () => {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const listItem = document.createElement("li");
            listItem.innerHTML = `
         <input type="checkbox" class="complete-checkbox" ${task.completed ? "checked" : ""}>
         <span class="${task.completed ? "completed" : ""}">${task.text}</span>
         <div class="actions">
           <button class="edit-btn">Edit</button>
           <button class="delete-btn">Delete</button>
         </div>
       `;
            const checkbox = listItem.querySelector(".complete-checkbox");
            const deleteBtn = listItem.querySelector(".delete-btn");
            const editBtn = listItem.querySelector(".edit-btn");
            const span = listItem.querySelector("span");
            // ✅ Toggle completion
            checkbox.addEventListener("change", () => {
                task.completed = checkbox.checked;
                saveTasks();
                renderTasks();
            });
            // ✅ Delete a task
            deleteBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            });
            // ✅ Edit a task
            editBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                const currentText = span.textContent;
                // Create an input field for editing
                const editInput = document.createElement("input");
                editInput.type = "text";
                editInput.value = currentText;
                editInput.className = "edit-input";
                // Replace span with input
                listItem.replaceChild(editInput, span);
                editInput.focus();
                // Save on Enter or when input loses focus
                const saveEdit = () => {
                    const newText = editInput.value.trim();
                    if (newText === "") {
                        alert("Task cannot be empty!");
                        return;
                    }
                    tasks[index].text = newText;
                    saveTasks();
                    renderTasks();
                };
                editInput.addEventListener("keypress", (ev) => {
                    if (ev.key === "Enter") saveEdit();
                });
                editInput.addEventListener("blur", saveEdit);
            });
            taskList.appendChild(listItem);
        });
    };
    // Add a new task
    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") {
            alert("Please enter a task!");
            return;
        }
        tasks.push({ text: taskText, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = "";
    };
    // Event listeners
    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addTask();
    });
    // Initial render
    renderTasks();
});