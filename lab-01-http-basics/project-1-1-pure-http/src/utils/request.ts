import { IncomingMessage, ServerResponse } from "http";
import { sendBadRequest, sendCreated } from "./response";

export function handlePost(request: IncomingMessage, response: ServerResponse) {
    let body = '';

    request.on('data', (chunk) => {
        body += chunk.toString();
    });

    request.on('end', () => {
        try {
            const data = JSON.parse(body);

            sendCreated(response, data);
        } catch (error) {
            sendBadRequest(response, 'Bad Request');
        }
    })
}