import { IncomingMessage, ServerResponse } from 'http';
import { sendBadRequest, sendNotFound, sendSuccess } from './utils/response';
import * as todoController from './controllers/todoController';
import { extractId } from './utils/request';

export function handleRoutes(request: IncomingMessage, response: ServerResponse) {
    const { method, url } = request;

    if (method === 'GET' && url === '/') {
        return sendSuccess(response, { message: 'HOME' });
    } else if (method === 'GET' && url === '/api/todos') {
        return todoController.listTodos(request, response);
    } else if (method === 'GET' && url?.startsWith('/api/todos/')) {
        const id = extractId(url);

        if (!id) {
            return sendBadRequest(response, 'ID is required');
        }

        return todoController.getTodoById(request, response, id);
    } else if (method === 'POST' && url === '/api/todos') {
        return todoController.createTodo(request, response);
    } else if (method === 'PUT' && url?.startsWith('/api/todos/')) {
        const id = extractId(url);

        if (!id) {
            return sendBadRequest(response, 'ID is required');
        }

        return todoController.updateTodo(request, response, id);
    } else if (method === 'DELETE' && url?.startsWith('/api/todos/')) {
        const id = extractId(url);

        if (!id) {
            return sendBadRequest(response, 'ID is required');
        }

        return todoController.deleteTodo(request, response, id);
    } else {
        return sendNotFound(response);
    }
}