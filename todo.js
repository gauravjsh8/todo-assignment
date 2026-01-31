// const addBtn = document.getElementById("addBtn");
// const todoInput = document.getElementById("todoInput");
// const todoList = document.getElementById("todoList");

// addBtn.addEventListener("click", function () {
//   const text = todoInput.value.trim();

//   if (text === "") {
//     alert("Please enter a todo item");
//     return;
//   }

//   // Create list item
//   const li = document.createElement("li");
//   li.textContent = text + " ";

//   // Create remove button
//   const removeBtn = document.createElement("button");
//   removeBtn.textContent = "Remove";

//   // Remove item when button clicked
//   removeBtn.addEventListener("click", function () {
//     todoList.removeChild(li);
//   });

//   // Add button to list item
//   li.appendChild(removeBtn);

//   // Add list item to todo list
//   todoList.appendChild(li);

//   // Clear input field
//   todoInput.value = "";
// });
const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const priorityInput = document.getElementById("priorityInput");
const todoList = document.getElementById("todoList");

// Load todos from localStorage or empty array
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render todo list from array
function renderTodos() {
  todoList.innerHTML = "";

  // Sort by priority (high → low)
  todos.sort((a, b) => b.priority - a.priority);

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.textContent = `${todo.text} (Priority: ${todo.priority}) `;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(removeBtn);
    todoList.appendChild(li);
  });
}

// Save array to browser memory
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  const priority = Number(priorityInput.value);

  if (text === "" || priority === 0) {
    alert("Please enter task and priority");
    return;
  }

  todos.push({ text, priority });
  saveTodos();
  renderTodos();

  todoInput.value = "";
  priorityInput.value = "";
});

// Load todos on page refresh
renderTodos();
