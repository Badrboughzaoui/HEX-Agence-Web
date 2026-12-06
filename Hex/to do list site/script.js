let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const remainingCount = document.getElementById('remainingCount');
const errorMessage = document.getElementById('errorMessage'); 


addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') { 
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        showErrorMessage('Please enter a task name.');
        taskInput.focus();
        return;
    }
    
    hideErrorMessage();

    const newTask = {
        id: Date.now(), 
        text: taskText,
        done: false
    };

    tasks.push(newTask);
    saveTasks(); 
    renderTasks(); 
    taskInput.value = '';
    taskInput.focus();
}

function showErrorMessage(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('visible');
    setTimeout(hideErrorMessage, 3000); 
}

function hideErrorMessage() {
    errorMessage.classList.remove('visible');
}

function toggleDone(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        updateStats();
        return;
    }

    emptyState.style.display = 'none';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.done ? 'done' : ''}`;
        li.setAttribute('role', 'checkbox');
        li.setAttribute('aria-checked', task.done);

        li.innerHTML = `
            <div class="task-checkbox"></div>
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" aria-label="Delete task" title="Delete task">×</button>
        `;

        li.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) return; 
            toggleDone(task.id);
        });

        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        });

        taskList.appendChild(li);
    });

    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;
    const remaining = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    remainingCount.textContent = remaining;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

renderTasks();