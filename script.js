let taskList = [];

let todo = document.querySelector("#todo");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");

let dragElement = null;

console.log(todo,progress,done);

let tasks = document.querySelectorAll(".task-card");
tasks.forEach(task =>{
    task.addEventListener("drag",function(){
        // console.log("draging",e);
        dragElement = this; 
        // this means card
    })
})

function updateTaskCount() {
    [todo, progress, done].forEach((col) => {
        const taskCount = col.querySelectorAll(".task-card").length;
        col.closest(".column").querySelector(".count").textContent = taskCount;
    });
}

function addDragEventsOnColumn(column,status){
    column.addEventListener("dragenter",function(e){
        e.preventDefault();
        this.closest(".column").classList.add("hover-over");
    })
    column.addEventListener("dragover",function(e){
        e.preventDefault();
    })
    column.addEventListener("dragleave",function(e){
        e.preventDefault();
        this.closest(".column").classList.remove("hover-over");
    })
    column.addEventListener("drop", function (e) {
        e.preventDefault();
        this.closest(".column").classList.remove("hover-over");
        if (dragElement) {
           this.appendChild(dragElement);
        // this means column
            let select = dragElement.querySelector(".task-status");
            select.value = status;
        }
        updateTaskCount();
        saveTasks();
    });
}
addDragEventsOnColumn(todo,"todo");
addDragEventsOnColumn(progress,"progress");
addDragEventsOnColumn(done,"done");

let openModal = document.querySelector("#openModal");
let overlay = document.querySelector(".overlay");
let modal = document.querySelector(".modal")

openModal.addEventListener("click",function(e){
    e.preventDefault();
    overlay.classList.add("active");
})
overlay.addEventListener("click",function(e){
    e.preventDefault();
    overlay.classList.remove("active");
})
modal.addEventListener("click", function (e) {
    e.stopPropagation();
});

function createTaskCard(title, description) {

    // Card
    const card = document.createElement("div");
    card.className = "task-card";
    card.draggable = true;

    // Title
    const taskTitle = document.createElement("h2");
    taskTitle.textContent = title;

    // Description
    const taskDescription = document.createElement("p");
    taskDescription.textContent = description;

    // Footer
    const footer = document.createElement("div");
    footer.className = "task-footer";

    // Top Section
    const top = document.createElement("div");
    top.className = "task-top";

    // Select
    const select = document.createElement("select");
    select.className = "task-status";

    const todoOption = document.createElement("option");
    todoOption.value = "todo";
    todoOption.textContent = "📝 To Do";

    const progressOption = document.createElement("option");
    progressOption.value = "progress";
    progressOption.textContent = "🚀 In Progress";

    const doneOption = document.createElement("option");
    doneOption.value = "done";
    doneOption.textContent = "✅ Done";

    select.append(todoOption, progressOption, doneOption);

    select.addEventListener("change", function () {
    const card = this.closest(".task-card");
    switch (this.value) {
        case "todo":
            todo.appendChild(card);
            break;
        case "progress":
            progress.appendChild(card);
            break;
        case "done":
            done.appendChild(card);
            break;
    }
    updateTaskCount();
    saveTasks();
});

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    // Add Select & Button
    top.append(select, deleteBtn);

    // Add Top into Footer
    footer.appendChild(top);

    // Add Everything into Card
    card.append(
        taskTitle,
        taskDescription,
        footer
    );
    updateTaskCount();

    card.addEventListener("drag",function(){
        dragElement = this;
    })

    return card;
}

const titleInput = document.querySelector("#task-title");
const descriptionInput = document.querySelector("#task-description");
const submitBtn = document.querySelector("#addnewtask");

submitBtn.addEventListener("click", function () {

    let title = titleInput.value;
    let description = descriptionInput.value;

    if (title === "" || description === "") {
        alert("Please fill all fields.");
        return;
    }

    let newCard = createTaskCard(title, description);
    todo.appendChild(newCard);
    updateTaskCount();

    saveTasks();
    overlay.classList.remove("active");
    titleInput.value = "";
    descriptionInput.value = "";

});

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        e.target.closest(".task-card").remove();
        updateTaskCount();
        saveTasks();
    }
});

function saveTasks() {
    taskList = [];
    document.querySelectorAll(".task-card").forEach(card => {
        const title = card.querySelector("h2").textContent;
        const description = card.querySelector("p").textContent;
        const status = card.querySelector(".task-status").value;
        taskList.push({
            title,
            description,
            status
        });
    });
    localStorage.setItem("tasks", JSON.stringify(taskList));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (!savedTasks) return;

    savedTasks.forEach(task => {
        const card = createTaskCard(task.title, task.description);
        card.querySelector(".task-status").value = task.status;
        switch (task.status) {

            case "todo":
                todo.appendChild(card);
                break;

            case "progress":
                progress.appendChild(card);
                break;

            case "done":
                done.appendChild(card);
                break;
        }
    });
    updateTaskCount();
}
loadTasks();






