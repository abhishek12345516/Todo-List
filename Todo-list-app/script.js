const input = document.getElementById("todo-input");
const addbtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Load saved todos
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Create one todo DOM element
function createTodoNode(todo, index) {
  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.alignItems = "center";
  li.style.marginBottom = "8px";

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = !!todo.completed;

  // Text span
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 10px";

  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }

  // Checkbox toggle event
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    textSpan.style.textDecoration = todo.completed ? "line-through" : "none";
    saveTodos();
  });

  // Edit on double click
  textSpan.addEventListener("dblclick", () => {
    const newText = prompt("Edit todo:", todo.text);
    if (newText && newText.trim() !== "") {
      todo.text = newText.trim();
      saveTodos();
      render();
    }
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.style.marginLeft = "10px";
  delBtn.style.background = "red";
  delBtn.style.color = "white";
  delBtn.style.border = "none";
  delBtn.style.padding = "4px 8px";
  delBtn.style.borderRadius = "4px";
  delBtn.style.cursor = "pointer";

  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    saveTodos();
    render();
  });

  li.appendChild(checkbox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);

  return li;
}

// Render whole list
function render() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const node = createTodoNode(todo, index);
    list.appendChild(node);
  });
}

// Add new todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text: text, completed: false });
  input.value = "";
  saveTodos();
  render();
}

// Add button
addbtn.addEventListener("click", addTodo);

// Enter key submit
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

// Initial render
render();
