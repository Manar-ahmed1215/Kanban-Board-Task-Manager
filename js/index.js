const titleInput = document.getElementById("title-task-to-do");
const priorityInput = document.getElementById("task-priority");
const dateInput = document.getElementById("task-due-date");
const descriptionInput = document.getElementById("task-description");
const btnAdd = document.getElementById("btnAdd");
const btnEdite = document.getElementById("btnEdite");
const pluse = document.getElementById("add");
const toDoTask = document.getElementById("to-do-task");
const inProgresTask = document.getElementById("in-progres");
const completedTask = document.getElementById("completed");
const tasksContainers = document.querySelectorAll(".Tasks");
const MyModal = document.getElementById("myModal");
// @ts-ignore
const myModal = new bootstrap.Modal(MyModal);
MyModal.addEventListener("shown.bs.modal", function () {
    titleInput.focus();
});
let tasks = [];
let isEdite = false;
const storage = localStorage.getItem("tasks");
if (storage) {
    tasks = JSON.parse(storage);
    for (let task of tasks) {
        task.time = new Date(task.time);
        if (task.date)
            task.date = new Date(task.date);
    }
    display();
    counter();
}
else {
    display();
}
pluse.addEventListener("click", function () {
    btnAdd.classList.remove("d-none");
    btnEdite.classList.add("d-none");
});
function addTak() {
    if (isEdite !== false) {
        for (let task of tasks) {
            if (task.id === isEdite) {
                task.title = titleInput.value;
                task.description = descriptionInput.value;
                task.priority = priorityInput.value;
                break;
            }
        }
        successMessage("Task updated successfully!");
        isEdite = false;
    }
    else {
        let newID = 1;
        if (tasks.length > 0) {
            let lastID = tasks.length - 1;
            newID = tasks[lastID].id + 1;
        }
        else {
            newID = 1;
        }
        const newTask = {
            id: newID,
            title: titleInput.value,
            priority: priorityInput.value,
            date: dateInput.value ? new Date(dateInput.value) : null,
            time: new Date(),
            description: descriptionInput.value,
            status: "todo"
        };
        tasks.push(newTask);
        successMessage("Task added successfully!");
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
    display();
    counter();
    clear();
    myModal.hide();
}
document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && MyModal.classList.contains("show")) {
        if (validateTitle() === true) {
            addTak();
        }
        else {
            return;
        }
    }
});
btnAdd.addEventListener("click", function () {
    if (validateTitle() === true) {
        addTak();
    }
    else {
        return;
    }
});
btnEdite.addEventListener("click", function () {
    if (validateTitle() === true) {
        addTak();
    }
    else {
        return;
    }
});
function timeAgo(taskDate) {
    const now = new Date();
    const difference = now.getTime() - taskDate.getTime();
    const seconds = Math.floor(difference / 1000);
    const minutes = Math.floor(difference / (1000 * 60));
    const hours = Math.floor(difference / (1000 * 60 * 60));
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    if (seconds < 60) {
        return "Just now";
    }
    if (minutes < 60) {
        return `${minutes}m ago`;
    }
    if (hours < 24) {
        return `${hours}h ago`;
    }
    else {
        return `${days}d ago`;
    }
}
function shortDate(taskDATE) {
    if (!taskDATE) {
        return null;
    }
    else {
        const shortDate = taskDATE.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return `${shortDate}`;
    }
}
function dayAgo(taskDate) {
    if (!taskDate) {
        return false;
    }
    const now = new Date().getTime();
    const taskTime = taskDate.getTime();
    const difference = taskTime - now;
    const oneDay = 24 * 60 * 60 * 1000;
    return difference > 0 && difference <= oneDay;
}
function displayToDo() {
    let display = "";
    for (let task of tasks) {
        if (task.status == "todo") {
            const taskID = String(task.id).padStart(3, '0');
            display += `
      <div class="todotask task bg-white" data-id="${task.id}">
        <div class="d-flex justify-content-between">
          <span id="taskID" class="d-block position-relative">#${taskID}</span>
          <div class="edit">
            <button><i class="fa-solid fa-pen btnedite"></i></button>
            <button><i class="fa-solid fa-trash-can btndelete"></i></button>
          </div>
        </div>

        <p id="taskTitle" class="text-black">${task.title}</p>
        <p>${task.description}</p>
        <span id="select" class="d-inline-block position-relative text-uppercase ${task.priority === 'low' ? 'low-select' : task.priority === 'medium' ? 'medium-select' : 'high-select'} "><span class="${task.priority === 'low' ? 'low-span-dot' : task.priority === 'medium' ? 'medium-span-dot' : 'high-span-dot'}"></span>${task.priority}</span>
        ${dayAgo(task.date) === true ? `<span class="one-day text-uppercase ms-3">Due Soon</span>` : ``}
        <div id="time">
        ${shortDate(task.date) === null ? `` : `<span class="me-2 ${dayAgo(task.date) === true ? `text-orange` : ``}"><i class="fa-regular fa-calendar"></i> <span>${shortDate(task.date)}</span></span>`}
         <span><i class="fa-regular fa-clock"></i> <span>${timeAgo(task.time)}</span></span>
        </div>
        <div class="mt-3 card-footer position-relative pt-2">
          <button class="btnstart"><i class="fa-solid fa-play me-1"></i>start</button>
          <button class="btncomplete"><i class="fa-solid fa-check me-1"></i>Complete</button>
        </div>
      </div>
      `;
        }
    }
    if (display === "") {
        display = `
      <div class="empty flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center ">
        <i class="fa-regular fa-folder-open"></i>
        <p>No tasks yet</p>
        <p>Click + to add one</p>
      </div>
    `;
    }
    toDoTask.innerHTML = display;
}
function displayInProgres() {
    let display = "";
    for (let task of tasks) {
        if (task.status == "inprogress") {
            const taskID = String(task.id).padStart(3, '0');
            display += `
       <div class="inprogres task bg-white" data-id="${task.id}">
              <div class="d-flex justify-content-between">
                <span id="taskID" class="d-block position-relative">#${taskID}</span>
                <div class="edit ">
                  <button ><i class="fa-solid fa-pen btnedite"></i></button>
                  <button ><i class="fa-solid fa-trash-can btndelete"></i></button>


                </div>
              </div>

              <p id="taskTitle" class="text-black">${task.title}</p>
              <p>${task.description}</p>
        <span id="select" class="d-inline-block position-relative text-uppercase ${task.priority === 'low' ? 'low-select' : task.priority === 'medium' ? 'medium-select' : 'high-select'} "><span class="${task.priority === 'low' ? 'low-span-dot' : task.priority === 'medium' ? 'medium-span-dot' : 'high-span-dot'}"></span>${task.priority}</span>
        ${dayAgo(task.date) === true ? `<span class="one-day text-uppercase ms-3">Due Soon</span>` : ``}

        <div id="time">
        ${shortDate(task.date) === null ? `` : `<span class="me-2 ${dayAgo(task.date) === true ? `text-orange` : ``}"><i class="fa-regular fa-calendar"></i> <span>${shortDate(task.date)}</span></span>`}
         <span><i class="fa-regular fa-clock"></i> <span>${timeAgo(task.time)}</span></span>
        </div>
              <div class="mt-3 card-footer position-relative pt-2">
                <button class="btntodo"><i class="fa-solid fa-arrow-rotate-left me-1"></i>To Do</button>
                <button class="btncomplete"><i class="fa-solid fa-check me-1"></i>Complete</button>
              </div>

            </div>
      `;
        }
    }
    if (display === "") {
        display = `
    <div class="empty flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center ">

              <i class="fa-regular fa-folder-open"></i>
              <p>No tasks yet</p>
              <p>Click + to add one</p>

            </div>
    `;
    }
    inProgresTask.innerHTML = display;
}
function displayCompleted() {
    let display = "";
    for (let task of tasks) {
        if (task.status == "completed") {
            const taskID = String(task.id).padStart(3, '0');
            display += `
        <div class="completed task bg-white" data-id="${task.id}">
              <div class="d-flex justify-content-between">
                <span id="taskID" class="d-block position-relative">#${taskID}</span>
                <div class="edit">
                  <button ><i class="fa-solid fa-pen btnedite"></i></button>
                  <button ><i class="fa-solid fa-trash-can btndelete"></i></button>


                </div>
              </div>

              <p id="taskTitle"><del class="text-black"><span class="gray-text2">${task.title}</span></del></p>
        <span id="select" class="d-inline-block position-relative text-uppercase ${task.priority === 'low' ? 'low-select' : task.priority === 'medium' ? 'medium-select' : 'high-select'} "><span class="${task.priority === 'low' ? 'low-span-dot' : task.priority === 'medium' ? 'medium-span-dot' : 'high-span-dot'}"></span>${task.priority}</span>
              <span class="d-inline-block done"><i class="fa-solid fa-check me-1"></i>DONE</span>
              <div id="time">
        ${shortDate(task.date) === null ? `` : `<span class="me-2"><i class="fa-regular fa-calendar"></i> <span>${shortDate(task.date)}</span></span>`}
         <span><i class="fa-regular fa-clock"></i> <span>${timeAgo(task.time)}</span></span>
        </div>
              <div class="mt-3 card-footer position-relative pt-2">
                <button class="btntodo"><i class="fa-solid fa-arrow-rotate-left me-1"></i>To Do</button>
                <button class="btnstart"><i class="fa-solid fa-play me-1"></i>Start</button>
              </div>

            </div>
      `;
        }
    }
    if (display === "") {
        display = `
    <div class="empty flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center ">

              <i class="fa-regular fa-folder-open"></i>
              <p>No tasks yet</p>
              <p>Click + to add one</p>

            </div>
    `;
    }
    completedTask.innerHTML = display;
}
function display() {
    displayToDo();
    displayInProgres();
    displayCompleted();
}
function clear() {
    titleInput.value = "";
    priorityInput.value = "low";
    dateInput.value = "";
    descriptionInput.value = "";
}
for (let container of tasksContainers) {
    container.addEventListener("click", function (e) {
        const target = e.target;
        const containerElement = target.closest(".task");
        if (!containerElement)
            return;
        const id = Number(containerElement.dataset.id);
        /////////////////delete/////////////////////////
        if (target.closest(".btndelete")) {
            deleteTask(id);
            return;
        }
        //////////////////edite////////////
        if (target.closest(".btnedite")) {
            editTask(id);
        }
        ////////////////////////////////////
        for (let task of tasks) {
            if (task.id === id) {
                if (target.closest(".btnstart")) {
                    task.status = "inprogress";
                }
                else if (target.closest(".btntodo")) {
                    task.status = "todo";
                }
                else if (target.closest(".btncomplete")) {
                    task.status = "completed";
                }
                break;
            }
        }
        localStorage.setItem("tasks", JSON.stringify(tasks));
        display();
        counter();
    });
}
//////////////////fun delete///////////////////
function deleteTask(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks.splice(i, 1);
            break;
        }
    }
    for (let i = 0; i < tasks.length; i++) {
        tasks[i].id = i + 1;
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
    display();
    counter();
}
////////////////////////////fun edite//////////////////
function editTask(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            const task = tasks[i];
            titleInput.value = task.title;
            priorityInput.value = task.priority;
            dateInput.value = task.date?.toISOString().split("T")[0] ?? "";
            descriptionInput.value = task.description;
            isEdite = id;
            myModal.show();
            break;
        }
    }
    btnAdd.classList.add("d-none");
    btnEdite.classList.remove("d-none");
}
///////////////fun counter//////////////////////////
function counter() {
    const numOfTaskToDo = document.getElementById("num-of-task-to-do");
    const numOfTaskInprogress = document.getElementById("num-of-task-inprogres");
    const numOfTaskCompleted = document.getElementById("num-of-task-completed");
    let counterTaskToDo = 0;
    let counterTaskInprogress = 0;
    let counterTaskCompleted = 0;
    for (let task of tasks) {
        if (task.status === "todo") {
            counterTaskToDo++;
        }
        if (task.status === "inprogress") {
            counterTaskInprogress++;
        }
        if (task.status === "completed") {
            counterTaskCompleted++;
        }
    }
    numOfTaskToDo.innerText = counterTaskToDo.toString();
    numOfTaskInprogress.innerText = counterTaskInprogress.toString();
    numOfTaskCompleted.innerText = counterTaskCompleted.toString();
}
//////////////////////valid/////////////////////
const msg = document.getElementById("input-error");
function validateTitle() {
    const text = titleInput.value.trim();
    if (text.length < 3) {
        titleInput.classList.add("input-error");
        msg.classList.remove("d-none");
        return false;
    }
    titleInput.classList.remove("input-error");
    msg.classList.add("d-none");
    return true;
}
titleInput.addEventListener("input", function () {
    if (titleInput.value.trim().length >= 3) {
        titleInput.classList.remove("input-error");
        msg.classList.add("d-none");
    }
});
/////////////////////////////////////toast////////////////////
function successMessage(message) {
    const msg = document.getElementById("successMsg");
    msg.innerText = message;
    msg.classList.remove("d-none");
    setTimeout(() => {
        msg.classList.add("d-none");
    }, 2000);
}

