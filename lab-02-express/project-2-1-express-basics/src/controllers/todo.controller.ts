import { Request, Response } from 'express';
import { findTodoById, findTodoIndexById, generateId, Todo, todos } from '../models/todo.model';

export async function listTodos(req: Request, res: Response) {
    res.json(todos);
}

export async function getTodoById(req: Request, res: Response) {
    const todo = findTodoById(Number(req.params.id));
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    res.json(todo);
}

export async function createTodo(req: Request, res: Response) {
    const { title, description } = req.body;

    const newTodo: Todo = {
        id: generateId(),
        title: title.trim(),
        description: description?.trim(),
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    }
    todos.push(newTodo);
    res.status(201).json(newTodo);
}

export async function updateTodo(req: Request, res: Response) {
    const todo = findTodoById(Number(req.params.id));
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    const { title, description, completed } = req.body;
    
    todo.title = title.trim();
    todo.description = description?.trim() || todo.description;
    todo.completed = completed ?? todo.completed;
    todo.updatedAt = new Date();
    res.json(todo);
}

export async function deleteTodo(req: Request, res: Response) {
    const index = findTodoIndexById(Number(req.params.id));
    if (index === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    todos.splice(index, 1);
    res.status(204).send();
}