import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import { errorHandler } from './middlewares/errorMiddleware.js';

dotenv.config();

const app = express();
app.use(express.json());

// api routes
app.use('/api/v1', userRoutes);
// app.use('/api/v1/secure', auth, secureRoutes)

// error handler (must be last)
app.use(errorHandler);

export default app;
