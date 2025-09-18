let todos = []
let currentFilter = 'all' // state filter aktif

function addTodo() {
    const todoInput = document.getElementById('todoInput')
    const todoDate = document.getElementById('todoDate')

    const task = todoInput.value.trim()
    const dueDate = todoDate.value

    if (!task || !dueDate) {
        alert("⚠️ Please fill in both Task and Due Date!")
        return
    }

    const status = 'Pending⌛'
    todos.push({ task, dueDate, status })
    todoInput.value = ''
    todoDate.value = ''

    renderTodos(currentFilter) // tetap pakai filter terakhir
}

function toggleStatus(index) {
    todos[index].status = todos[index].status === 'Pending⌛' ? 'Completed☑️' : 'Pending⌛'
    renderTodos(currentFilter) // tetap pakai filter terakhir
}

function deleteTodo(index) {
    if (confirm("⚠️ Are you sure you want to delete this task?")) {
        todos.splice(index, 1)
        renderTodos(currentFilter)
    }
}

function deleteAllTodo() {
    if (confirm("⚠️ Are you sure you want to delete ALL tasks?")) {
        todos = []
        renderTodos(currentFilter)
    }
}


function renderTodos(filter = 'all') {
    const todoList = document.getElementById('todoList')
    todoList.innerHTML = ''

    const filteredTodos = todos.filter(todo => {
        if (filter === 'all') return true
        return todo.status === filter
    })

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<tr><td colspan="4" class="text-center p-4">No tasks available, you can chill...</td></tr>'
        return
    }

    filteredTodos.forEach((todo, index) => {
        const toggleText = todo.status === 'Pending⌛' ? 'Mark Complete' : 'Mark Incomplete'
        const row = document.createElement('tr')
        row.innerHTML = `
            <td class="p-2 break-words text-left">${todo.task}</td>
            <td class="p-2 text-center">${todo.dueDate}</td>
            <td class="p-2 text-center">${todo.status}</td>
            <td class="p-2">
                <div class="flex gap-2 justify-center w-full">
                    <button onclick="toggleStatus(${todos.indexOf(todo)})" 
                        class="bg-green-500 text-white rounded px-2 py-1 w-1/2">
                        ${toggleText}
                    </button>
                    <button onclick="deleteTodo(${todos.indexOf(todo)})" 
                        class="bg-red-500 text-white rounded px-2 py-1 w-1/2">
                        Delete
                    </button>
                </div>
            </td>
        `
        todoList.appendChild(row)
    })
}

document.getElementById('filterTodo').addEventListener('change', (e) => {
    currentFilter = e.target.value // simpan filter terakhir
    renderTodos(currentFilter)
})

// Initial render
renderTodos(currentFilter)
