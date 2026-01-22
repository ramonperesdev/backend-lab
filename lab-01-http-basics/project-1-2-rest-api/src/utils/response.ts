import { ServerResponse } from "http";

export function sendJSON(response: ServerResponse, statusCode: number, data: any) {
    response.writeHead(statusCode, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify(data));
}

export function sendSuccess(response: ServerResponse, data: any) {
    sendJSON(response, 200, data);
}

export function sendError(response: ServerResponse, statusCode: number, error: string) {
    sendJSON(response, statusCode, { error });
}

export function sendCreated(response: ServerResponse, data: any) {
    sendJSON(response, 201, { message: 'Created', data });
}

export function sendNotFound(response: ServerResponse) {
    sendJSON(response, 404, { message: 'NOT FOUND' });
}

export function sendBadRequest(response: ServerResponse, error: string) {
    sendJSON(response, 400, { message: 'Bad Request', error: error });
}

export function sendInternalServerError(response: ServerResponse, error: string) {
    sendJSON(response, 500, { message: 'Internal Server Error', error: error });
}

export function sendNoContent(response: ServerResponse) {
    response.writeHead(204);
    response.end();
}