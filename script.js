const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 1. Page load hone par pehle se save hue tasks browser se nikalna
document.addEventListener('DOMContentLoaded', loadTasksFromLocalStorage);

// 2. LocalStorage me Tasks Save karne ka Function
function saveTasksToLocalStorage() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        const text = li.querySelector('.task-text').textContent;
        tasks.push(text);
    });
    // Array ko text bana kar LocalStorage me save karna
    localStorage.setItem('myTodoList', JSON.stringify(tasks));
}

// 3. Saved Tasks ko Screen par Dikhane ka Function
function loadTasksFromLocalStorage() {
    const savedTasks = JSON.parse(localStorage.getItem('myTodoList')) || [];
    savedTasks.forEach(taskText => {
        createTaskElement(taskText);
    });
}

// 4. Task Element HTML banane ka Function
function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    // ✏️ Edit Button Logic
    const editBtn = li.querySelector('.edit-btn');
    const taskSpan = li.querySelector('.task-text');

    editBtn.addEventListener('click', function() {
        if (editBtn.textContent === "Edit") {
            const currentText = taskSpan.textContent;
            taskSpan.innerHTML = `<input type="text" value="${currentText}" class="edit-input">`;
            editBtn.textContent = "Save";
            editBtn.style.backgroundColor = "#28a745";
        } else {
            const newText = li.querySelector('.edit-input').value;
            if (newText.trim() !== "") {
                taskSpan.textContent = newText;
                saveTasksToLocalStorage(); // Edit hone par LocalStorage update karo
            }
            editBtn.textContent = "Edit";
            editBtn.style.backgroundColor = "#ffc107";
        }
    });

    // 🗑️ Delete Button Logic
    li.querySelector('.delete-btn').addEventListener('click', function() {
        li.remove();
        saveTasksToLocalStorage(); // Delete hone par LocalStorage update karo
    });

    taskList.appendChild(li);
}

// 5. Add Button Click Event
addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Pehle kuch likho toh sahi!");
        return;
    }

    createTaskElement(taskText);
    saveTasksToLocalStorage(); // Naya task LocalStorage me save karo
    taskInput.value = "";
});