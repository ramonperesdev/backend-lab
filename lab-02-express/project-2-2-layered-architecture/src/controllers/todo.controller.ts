import { Request, Response } from 'express';
import { createTodoService, deleteTodoService, getTodoByIdService, listTodosService, updateTodoService } from '../services/todo.service';

export async function listTodos(req: Request, res: Response) {
    const todos = await listTodosService();

    res.json(todos);
}

export async function getTodoById(req: Request, res: Response) {
    try {
        const todo = await getTodoByIdService(Number(req.params.id));
        res.json(todo); 
    } catch (error) {
        res.status(404).json({ message: 'Todo not found' });
    }
}

export async function createTodo(req: Request, res: Response) {
    const { title, description } = req.body;
    const newTodo = await createTodoService(title, description);
    res.status(201).json(newTodo);
}

export async function updateTodo(req: Request, res: Response) {
    try {
        const todo = await updateTodoService(Number(req.params.id), req.body.title, req.body.completed, req.body.description);
        res.json(todo);
    } catch (error) {
        res.status(404).json({ message: 'Todo not found' });
    }
}

export async function deleteTodo(req: Request, res: Response) {
    try {
        await deleteTodoService(Number(req.params.id));
        res.sendStatus(204);
    } catch (error) {
        res.status(404).json({ message: 'Todo not found' });
    }
}
