interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

class TodoApp {
    private todos: Todo[] = [];
    private todoInput: HTMLInputElement;
    private todoList: HTMLUListElement;
    private todoForm: HTMLFormElement;

    constructor() {
        // Obtenemos las referencias a los elementos del DOM
        this.todoInput = document.getElementById('todo-input') as HTMLInputElement;
        this.todoList = document.getElementById('todo-list') as HTMLUListElement;
        this.todoForm = document.getElementById('todo-form') as HTMLFormElement;

        // Cargamos las tareas guardadas al iniciar la aplicación
        this.loadTodos();

        // Configuramos los eventos
        this.todoForm.addEventListener('submit', this.handleAddTodo.bind(this));
        // Agregamos el evento de click al elemento padre para delegación
        this.todoList.addEventListener('click', this.handleTodoActions.bind(this));
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }

    private saveTodos(): void {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    private loadTodos(): void {
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
            this.todos = JSON.parse(storedTodos);
            this.renderTodos();
        }
    }

    private handleAddTodo(event: Event): void {
        event.preventDefault(); // Evita que la página se recargue

        const text = this.todoInput.value.trim();
        if (text === '') return; // No añadir tareas vacías

        const newTodo: Todo = {
            id: this.generateId(),
            text,
            completed: false,
        };

        this.todos.push(newTodo);
        this.todoInput.value = ''; // Limpiar el input
        this.saveTodos();
        this.renderTodos(); // Volver a renderizar la lista
    }

    private handleTodoActions(event: Event): void {
        const target = event.target as HTMLElement;
        const listItem = target.closest('li'); // Encuentra el elemento <li> más cercano

        if (!listItem) return;

        const todoId = listItem.dataset.id; // Obtenemos el ID de la tarea
        if (!todoId) return;

        if (target.classList.contains('complete-btn')) {
            // Marcar/Desmarcar como completado
            this.toggleTodoCompleted(todoId);
        } else if (target.classList.contains('delete-btn')) {
            // Eliminar tarea
            this.deleteTodo(todoId);
        } else if (target.tagName === 'SPAN') {
             // Si se hace clic en el texto, también se marca/desmarca
            this.toggleTodoCompleted(todoId);
        }
    }

    private toggleTodoCompleted(id: string): void {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.renderTodos();
        }
    }

    private deleteTodo(id: string): void {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.renderTodos();
    }

    private renderTodos(): void {
        this.todoList.innerHTML = ''; // Limpiar la lista actual

        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.dataset.id = todo.id; // Almacenamos el ID en el HTML
            if (todo.completed) {
                li.classList.add('completed');
            }

            // Elemento span para el texto de la tarea
            const span = document.createElement('span');
            span.textContent = todo.text;
            span.title = 'Click para marcar/desmarcar';

            // Contenedor para los botones de acción
            const actionsDiv = document.createElement('div');
            actionsDiv.classList.add('actions');

            // Botón de completar
            const completeBtn = document.createElement('button');
            completeBtn.classList.add('complete-btn');
            completeBtn.innerHTML = todo.completed ? '&#10003;' : '&#x25CB;'; // Símbolo de check o círculo
            completeBtn.title = todo.completed ? 'Desmarcar' : 'Marcar como completada';

            // Botón de eliminar
            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete-btn');
            deleteBtn.innerHTML = '&times;'; // Símbolo de "x"
            deleteBtn.title = 'Eliminar tarea';

            actionsDiv.appendChild(completeBtn);
            actionsDiv.appendChild(deleteBtn);

            li.appendChild(span);
            li.appendChild(actionsDiv);
            this.todoList.appendChild(li);
        });
    }
}

// Iniciar la aplicación cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});