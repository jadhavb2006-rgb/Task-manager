let tasks = [];

// Add Task
function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter your task");
    }

    else {

        let newTask = {
            name: taskName,
            completed: false
        };

        tasks.push(newTask);

        input.value = "";

        displayTasks();
    }
}


// Display Tasks
function displayTasks() {

    let pending = document.getElementById("pendingTasks");

    let completed = document.getElementById("completedTasks");

    pending.innerHTML = "";
    completed.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.innerText = task.name;

        let completeBtn = document.createElement("button");

        completeBtn.innerText = task.completed ? "Undo" : "Complete";

        completeBtn.className = "complete";

        completeBtn.onclick = function() {
            completeTask(index);
        };

        let deleteBtn = document.createElement("button");

        deleteBtn.innerText = "Delete";

        deleteBtn.className = "delete";

        deleteBtn.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(span);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        if (task.completed === true) {
            completed.appendChild(li);
        }

        else {
            pending.appendChild(li);
        }

    });

}


// Complete Task
function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    displayTasks();

}


// Delete Task
function deleteTask(index) {

    tasks.splice(index, 1);

    displayTasks();

}