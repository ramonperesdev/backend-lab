import { Request, Response, NextFunction } from 'express';

export function validateTodo(req: Request, res: Response, next: NextFunction) {
    const { title } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ message: 'Title is required' });
    }

    if (title.length > 100) {
        return res.status(400).json({ message: 'Title must be less than 100 characters' });
    }

    next();
}