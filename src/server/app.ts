import express from 'express';
import cors from 'cors';
import alumniRoutes from './routes/alumni.ts';
import exportRoutes from './routes/export.ts';
import viewRoutes from './routes/views.ts';
import { errorHandler } from './middleware/errorHandler.ts';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// API Routes
app.use('/api/alumni', alumniRoutes);
app.use('/api/export', exportRoutes);
app.use('/api/views', viewRoutes);

// Error Handler
app.use(errorHandler);

export default app;
