

const title = document.querySelector("#title");
const description = document.querySelector("#description");
const status = document.querySelector("#status");

const addTaskBtn = document.querySelector("#addTaskBtn");

const tasksContainer = document.querySelector("#tasksContainer");

const search = document.querySelector("#search");
const sortBtn = document.querySelector("#sortBtn");
const filterStatus = document.querySelector("#filterStatus");



let taskItems = JSON.parse(localStorage.getItem("tasks")) || [];

let editId = null;



function save() {
    localStorage.setItem("tasks", JSON.stringify(taskItems));
}



function renderTasks(tasks = taskItems) {

    let html = "";

    tasks.forEach(task => {

        html += `
<div class="bg-white rounded-2xl shadow-md p-5 border hover:shadow-xl duration-300">

    <div class="flex justify-between items-center">

        <h2 class="text-2xl font-bold">
            ${task.title}
        </h2>

        <span class="px-3 py-1 rounded-full text-sm font-semibold
        ${
            task.status === "Done"
            ? "bg-green-100 text-green-700"
            : task.status === "In Progress"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-red-100 text-red-700"
        }">

            ${task.status}

        </span>

    </div>

    <p class="text-gray-600 mt-4">
        ${task.description}
    </p>

    <div class="flex gap-3 mt-6">

        <button
            onclick="editTask(${task.id})"
            class="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg"
        >
            Edit
        </button>

        <button
            onclick="deleteTask(${task.id})"
            class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg"
        >
            Delete
        </button>

    </div>

</div>
`;

    });

    tasksContainer.innerHTML = html;

}

renderTasks();



addTaskBtn.addEventListener("click", function () {

    if (title.value.trim() == "" || description.value.trim() == "") {
        alert("Please fill all fields");
        return;
    }

    if (editId == null) {

        const task = {

            id: Date.now(),

            title: title.value,

            description: description.value,

            status: status.value

        };

        taskItems.push(task);

    } else {

        const task = taskItems.find(task => task.id == editId);

        task.title = title.value;
        task.description = description.value;
        task.status = status.value;

        editId = null;

        addTaskBtn.textContent = "Add Task";

    }

    save();

    renderTasks();

    resetForm();

});



function deleteTask(id) {

    taskItems = taskItems.filter(task => task.id != id);

    save();

    renderTasks();

}



function editTask(id) {

    const task = taskItems.find(task => task.id == id);

    title.value = task.title;

    description.value = task.description;

    status.value = task.status;

    editId = id;

    addTaskBtn.textContent = "Update Task";

}



function resetForm() {

    title.value = "";

    description.value = "";

    status.value = "Not Started";

}



search.addEventListener("input", function () {

    const value = search.value.toLowerCase();

    const filtered = taskItems.filter(task => {

        return task.title.toLowerCase().includes(value);

    });

    renderTasks(filtered);

});



sortBtn.addEventListener("click", function () {

    taskItems.sort(function (a, b) {

        return a.title.localeCompare(b.title);

    });

    save();

    renderTasks();

});



filterStatus.addEventListener("change", function () {

    if (filterStatus.value == "All") {

        renderTasks();

        return;

    }

    const filtered = taskItems.filter(task => {

        return task.status == filterStatus.value;

    });

    renderTasks(filtered);

});