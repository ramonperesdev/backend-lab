import { Request, Response, NextFunction } from 'express';
import { idSchema } from '../schemas/todo.schema';

export function validateId(req: Request, res: Response, next: NextFunction) {
    const result = idSchema.safeParse(req.params.id);
    if (!result.success) {
        const errors = result.error.issues.map(issue => issue.message).join(', ');
        return res.status(400).json({ error: 'Validation error', message: errors });
    }
    req.params.id = result.data as any;

    next();
}