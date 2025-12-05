let todoList = [];

const form = document.getElementById('todo-form');
const todoListContainer = document.getElementById('todo-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Date.now();
    const title = form.title.value;
    const description = form.description.value;
    fetch("https://getform.io/f/ajjdevna", {
        method: "POST",
        body: JSON.stringify({ id, title, description, completed: false }),
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    })
        .then(response => { todoList.push({ id, title, description, completed: false }); renderTodoList(); })
        .catch(error => console.log(error))

    form.reset();
});


const renderTodoList = () => {
    todoListContainer.innerHTML = '';
    todoList.forEach((todo) => {
        const todoItem = document.createElement('div');
        todoItem.classList.add('todo-item');
        todoItem.innerHTML = `
             <div class="todo-item">
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} onchange="completeTodo(${todo.id})">
                <div class="todo-content">
                    <div class="todo-title ${todo.completed ? 'completed' : ''}">${todo.title}</div>
                    <div class="todo-description ${todo.completed ? 'completed' : ''}">${todo.description}</div>
                </div>
                <div class="todo-actions">
                    <button class="btn btn-icon" onclick="completeTodo(${todo.id})" aria-label="Edit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                        </svg>
                    </button>
                    <button class="btn btn-icon btn-delete" onclick="deleteTodo(${todo.id})" aria-label="Delete">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2">
                            </path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        todoListContainer.appendChild(todoItem);
    });
}

const deleteTodo = (id) => {
    todoList = todoList.filter((todo) => todo.id !== id);
    renderTodoList();
}


const completeTodo = (id) => {
    console.log(id);
    const todo = todoList.find((todo) => todo.id === id);
    todo.completed = !todo.completed;
    renderTodoList();
}






// {
//     id: '',
//     title: '',
//     description: '',
//     completed: false,
// }