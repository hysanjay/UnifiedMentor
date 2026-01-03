const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  if (taskInput.value === "") {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="completeTask(this)">${taskInput.value}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  taskList.appendChild(li);
  taskInput.value = "";
}

function deleteTask(button) {
  button.parentElement.remove();
}

function completeTask(task) {
  task.classList.toggle("completed");
}
