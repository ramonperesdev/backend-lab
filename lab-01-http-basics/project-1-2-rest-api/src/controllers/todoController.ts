import { IncomingMessage, ServerResponse } from "http";
import { findTodoById, findTodoIndexById, generateId, Todo, todos } from "../models/todo";
import { sendBadRequest, sendCreated, sendNoContent, sendNotFound, sendSuccess } from "../utils/response";
import { parseBody } from "../utils/request";

export async function listTodos(request: IncomingMessage, response: ServerResponse) {
    sendSuccess(response, todos);
}

export async function getTodoById(request: IncomingMessage, response: ServerResponse, id: number) {
    const todo = findTodoById(id);

    if (!todo) {
        return sendNotFound(response);
    }

    sendSuccess(response, todo);
}

export async function createTodo(request: IncomingMessage, response: ServerResponse) {
    try {
        const body = await parseBody(request);

        if (!body.title) {
            return sendBadRequest(response, 'Title is required');
        }

        const newTodo: Todo = {
            id: generateId(),
            title: body.title,
            description: body.description,
            completed: body.completed ?? false,
            createdAt: new Date(),
            updatedAt: new Date(),
        }

        todos.push(newTodo);
        sendCreated(response, newTodo);
    } catch (error) {
        sendBadRequest(response, 'Invalid request body');
    }
}

export async function updateTodo(request: IncomingMessage, response: ServerResponse, id: number) {
    try {
        const index = findTodoIndexById(id);

        if (index === -1) {
            return sendNotFound(response);
        }
        
        const body = await parseBody(request);

        if (!body.title) {
            return sendBadRequest(response, 'Title is required');
        }

        todos[index] = {
            ...todos[index],
            title: body.title,
            description: body.description,
            completed: body.completed ?? todos[index].completed,
            updatedAt: new Date(),
        }
        
        sendSuccess(response, todos[index]);
    } catch (error) {
        sendBadRequest(response, 'Invalid request body');
    }
}

export async function deleteTodo(request: IncomingMessage, response: ServerResponse, id: number) {
    const index = findTodoIndexById(id);

    if (index === -1) {
        return sendNotFound(response);
    }

    todos.splice(index, 1);
    sendNoContent(response);
}