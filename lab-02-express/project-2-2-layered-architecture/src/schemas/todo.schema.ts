import { z } from "zod";

export const idSchema = z.string().regex(/^\d+$/, 'Invalid ID').transform(Number);

export const todoSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
    description: z.string().optional(),
    completed: z.boolean().optional(),
});