import { Router } from 'express';
import { createTodo, deleteTodo, getTodoById, listTodos, updateTodo } from '../controllers/todo.controller';
import { validateTodo } from '../middlewares/validateTodo';
import { validateId } from '../middlewares/validateId';

const router = Router();

router.get('/', listTodos);
router.get('/:id', validateId, getTodoById);
router.post('/', validateTodo, createTodo);
router.put('/:id', validateId, validateTodo, updateTodo);
router.delete('/:id', validateId, deleteTodo);

export default router;