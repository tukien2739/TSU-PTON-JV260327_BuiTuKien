let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let countId = 0;
let editId = null;

const taskForm = document.getElementById("taskForm");
const taskTableBody = document.getElementById("taskTableBody");

const nameInput = document.getElementById("name");
const assigneeInput = document.getElementById("assignee");
const deadlineInput = document.getElementById("deadline");
const statusSelect = document.getElementById("status");

const searchInput = document.getElementById("searchInput");

const nameError = document.getElementById("nameError");
const assigneeError = document.getElementById("assigneeError");
const deadlineError = document.getElementById("deadlineError");


function saveLocal() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}




function renderUi(arrTasks) {
    let tbodyHtml ="";
    for(let i = 0; i < arrTasks.length; i++){
        tbodyHtml += `
        <tr>
                <td>${arrTasks[i].id}</td>
                <td>${arrTasks[i].name}</td>
                <td>${arrTasks[i].assignee}</td>
                <td>${arrTasks[i].deadline}</td>
                <td>${arrTasks[i].status}</td>
                <td>
                    <button onclick="editTask(${arrTasks[i].id})">Sửa</button>
                    <button onclick="deleteTask(${arrTasks[i].id})">Xóa</button>
                </td>
            </tr>
        
        `;
    }
    taskTableBody.innerHTML = tbodyHtml;
}

function saveTask(e){
    e.preventDefault();
    let newTask ={
        id: countId++,
        name: nameInput.value,
        assignee: assigneeInput.value,
        deadline: deadlineInput.value,
        status: statusSelect.value
    };
    tasks.push(newTask);
    saveLocal();
    renderUi(tasks);
    taskForm.reset();
}

function deleteTask(taskId) {
    const isOk = confirm("Bạn có muốn xóa công việc này ?");
    if(!isOk) 
        return;
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            tasks.splice(i, 1);
            break;
        }
    }
    saveLocal();
    renderUi(tasks);
}

function searchTask() {
    const keyword = searchInput.value.trim().toLowerCase();
    const result = [];

    for (let i = 0; i < tasks.length; i++) {
        if (
            tasks[i].name.includes(keyword) ||
            tasks[i].assignee.includes(keyword)
        ){
            result.push(tasks[i]);
        }
    }
renderUi(result);

}

function sortTask() {
    tasks.sort(function(a, b){
        return a.name.localeCompare(b.name);
    });
    saveLocal();
    renderUi(tasks);
}
renderUi(tasks);

