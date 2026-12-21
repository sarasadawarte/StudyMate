
// Getting HTML elements

let taskInput = document.getElementById("taskInput");

let addButton = document.getElementById("addButton");

let taskList = document.getElementById("taskList");

let taskCount = document.getElementById("taskCount");


// Getting previously saved tasks

let tasks = JSON.parse(
    localStorage.getItem("studymateTasks")
) || [];


// Saving tasks in localStorage

function saveTasks() {

    localStorage.setItem(
        "studymateTasks",
        JSON.stringify(tasks)
    );

}


// Updating remaining task count

function updateCount() {

    let remaining = tasks.filter(
        task => !task.completed
    ).length;

    taskCount.textContent =
        "Remaining Tasks: " + remaining;

}


// Displaying tasks

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        let li = document.createElement("li");

        let span = document.createElement("span");

        span.textContent = task.text;


        // Checking completed tasks

        if (task.completed) {

            li.classList.add("completed");

        }


        // Marking task as completed

        span.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();

            displayTasks();

        });


        // Creating delete button

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.classList.add("delete-btn");


        // Deleting task

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            saveTasks();

            displayTasks();

        });


        li.appendChild(span);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    updateCount();

}


// Adding a new task

function addTask() {

    let taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    let newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    displayTasks();


    taskInput.value = "";

}


// Button click event

addButton.addEventListener("click", addTask);


// Display saved tasks when page opens

displayTasks();
