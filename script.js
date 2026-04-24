// قائمة المهام
let tasks = [];

// إضافة مهمة
function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();

  if (text === '') {
    alert('⚠️ كتب مهمة قبل الإضافة!');
    return;
  }

  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = '';
  renderTasks();
}

// عرض المهام
function renderTasks() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';

  if (tasks.length === 0) {
    list.innerHTML = '<p style="color:rgba(255,255,255,0.4); text-align:center;">لا توجد مهام بعد 📭</p>';
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';
    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button class="btn-done" onclick="toggleDone(${task.id})">
          ${task.done ? '↩️ تراجع' : '✅ تم'}
        </button>
        <button class="btn-delete" onclick="deleteTask(${task.id})">
          🗑️ حذف
        </button>
      </div>
    `;
    list.appendChild(li);
  });
}

// تغيير حالة المهمة
function toggleDone(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  renderTasks();
}

// حذف مهمة
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
  {
    // ... الكود الموجود ...
    updateCounter(); // زيد هاد السطر فالأخير
  }
}

// إضافة بـ Enter
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });
});
// fonctionnalite: compteur de tâches
function updateCounter() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  document.title = `📝 المهام (${done}/${total})`;
}
// fonctionnalite: local storage
function saveToStorage() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadFromStorage() {
  const saved = localStorage.getItem('tasks');
  if (saved) tasks = JSON.parse(saved);
  renderTasks();
}

document.addEventListener('DOMContentLoaded', loadFromStorage);