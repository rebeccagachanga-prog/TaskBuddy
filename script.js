const taskContainer = document.getElementById('task-container');
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render all tasks on page load
tasks.forEach(task => renderTask(task));

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render a single task as a card
function renderTask(task) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.classList.add(task.completed ? 'completed' : 'pending'); // class determines color (green for completed, yellow for pending)

  // Task title
  const title = document.createElement('span');
  title.textContent = task.title;
  title.className = 'task-title';
  if (task.completed) title.classList.add('completed');// strikethrough if done

  // Buttons container
  const buttons = document.createElement('div');
  buttons.className = 'task-buttons';

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.className = 'complete-btn';
  completeBtn.onclick = () => toggleComplete(task);

  // Edit button
  const editBtn = document.createElement('button');
  editBtn.textContent = '✎';
  editBtn.className = 'edit-btn';
  editBtn.onclick = () => editTask(task);

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => deleteTask(task);

  buttons.appendChild(completeBtn);
  buttons.appendChild(editBtn);
  buttons.appendChild(deleteBtn);

  card.appendChild(title);
  card.appendChild(buttons);

  taskContainer.appendChild(card);
}

// Add new task
addTaskBtn.onclick = () => {
  const title = taskInput.value.trim();
  if (!title) return alert("Enter a task!");

  const task = { id: Date.now(), title, completed: false };
  tasks.push(task);
  saveTasks();
  renderTask(task);
  taskInput.value = "";
};

// Toggle complete
function toggleComplete(task) {
  task.completed = !task.completed;
  saveTasks();
  refreshTasks();
}

// Edit task
function editTask(task) {
  const newTitle = prompt("Edit Task:", task.title);
  if (!newTitle) return;
  task.title = newTitle;
  saveTasks();
  refreshTasks();
}

// Delete task
function deleteTask(task) {
  tasks = tasks.filter(t => t.id !== task.id);
  saveTasks();
  refreshTasks();
}

// Refresh all tasks
function refreshTasks() {
  taskContainer.innerHTML = '';
  tasks.forEach(task => renderTask(task));
}