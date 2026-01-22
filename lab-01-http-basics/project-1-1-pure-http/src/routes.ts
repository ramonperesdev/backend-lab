import { IncomingMessage, ServerResponse } from 'http';
import { sendNotFound, sendSuccess } from './utils/response';

export function handleRoutes(request: IncomingMessage, response: ServerResponse) {
    const { method, url } = request;

    if (method === 'GET' && url === '/') {
        sendSuccess(response, { message: 'HOME' });
    } else if (method === 'GET' && url === '/users') {
        sendSuccess(response, { users: ['John', 'Jane', 'Jim'] });
    } else {
        sendNotFound(response);
    }
}