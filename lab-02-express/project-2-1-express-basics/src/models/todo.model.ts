export interface Todo {
    id: number;
    title: string;
    completed: boolean;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

export const todos: Todo[] = [];

let nextId = 1;

export function generateId(): number {
    return nextId++;
}

export function findTodoById(id: number): Todo | undefined {
    return todos.find(todo => todo.id === id);
}

export function findTodoIndexById(id: number): number {
    return todos.findIndex(todo => todo.id === id);
}
