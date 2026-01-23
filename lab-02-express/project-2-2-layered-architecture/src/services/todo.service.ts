import { findTodoIndexById, Todo } from "../models/todo.model";
import { createTodoRepository, deleteTodoRepository, getTodoByIdRepository, listTodosRepository, updateTodoRepository } from "../repositories/todo.repository";

export async function listTodosService(): Promise<Todo[]> {
    return await listTodosRepository();
}

export async function getTodoByIdService(id: number): Promise<Todo | undefined> {
    const todo = await getTodoByIdRepository(id);
    if (!todo) {
        throw new Error('Todo not found');
    }

    return todo;
}

export async function createTodoService(title: string, description?: string): Promise<Todo> {
    return await createTodoRepository(title, description);
}

export async function updateTodoService(id: number, title: string, completed: boolean, description?: string): Promise<Todo> {
    const todo = await updateTodoRepository(id, title, completed, description);
    if (!todo) {
        throw new Error('Todo not found');
    }

    return todo;
}

export async function deleteTodoService(id: number): Promise<void> {
    const index = findTodoIndexById(id);
    if (index === -1) {
        throw new Error('Todo not found');
    }

    return await deleteTodoRepository(id, index);
}