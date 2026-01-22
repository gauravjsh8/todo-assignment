const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", function () {
  const text = todoInput.value.trim();

  if (text === "") {
    alert("Please enter a todo item");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.textContent = text + " ";

  // Create remove button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";

  // Remove item when button clicked
  removeBtn.addEventListener("click", function () {
    todoList.removeChild(li);
  });

  // Add button to list item
  li.appendChild(removeBtn);

  // Add list item to todo list
  todoList.appendChild(li);

  // Clear input field
  todoInput.value = "";
});
