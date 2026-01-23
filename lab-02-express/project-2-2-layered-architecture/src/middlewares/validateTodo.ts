import { Request, Response, NextFunction } from 'express';
import { todoSchema } from '../schemas/todo.schema';

export function validateTodo(req: Request, res: Response, next: NextFunction) {
    const result = todoSchema.safeParse(req.body);
    if (!result.success) {
        const errors = result.error.issues.map(issue => issue.message).join(', ');
        return res.status(400).json({ error: 'Validation error', message: errors });
    }
    req.body = result.data;
    next();
}