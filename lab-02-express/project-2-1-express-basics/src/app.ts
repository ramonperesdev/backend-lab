import express from 'express';
import { logger } from './middlewares/logger';
import { errorHandler } from './middlewares/errorHandler';
import todoRoutes from './routes/todo.routes';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);

app.use('/api/todos', todoRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Not Found' });
});

app.use(errorHandler);

export default app;