import { findTodoById, findTodoIndexById, generateId, Todo, todos } from "../models/todo.model";

export async function listTodosRepository(): Promise<Todo[]> {
    return todos;
}

export async function getTodoByIdRepository(id: number): Promise<Todo | undefined> {
    return findTodoById(id);
}

export async function createTodoRepository(title: string, description?: string): Promise<Todo> {
    const newTodo: Todo = {
        id: generateId(),
        title: title.trim(),
        description: description?.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    }
    todos.push(newTodo);
    return newTodo;
}

export async function updateTodoRepository(id: number, title: string, completed: boolean, description?: string): Promise<Todo | undefined> {
    const index = findTodoIndexById(id);
    if (index === -1) {
        return undefined;
    }
    todos[index] = {
        ...todos[index],
        title: title.trim(),
        description: description?.trim(),
        completed: completed,
        updatedAt: new Date(),
    }
    return todos[index];
}

export async function deleteTodoRepository(id: number, index: number): Promise<void> {
    
    todos.splice(index, 1);
    return;
}