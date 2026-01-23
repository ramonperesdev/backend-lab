import http from 'http';
import { handleRoutes } from './routes';

const server = http.createServer(handleRoutes);

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});