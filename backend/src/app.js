import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import postRoutes from './routes/postRoutes.js';
import translationRoutes from './routes/translationsRoutes.js';

const app = express();

connectDB();

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:4173'],   // your frontend URL
    credentials: true                  // allow cookies (needed for HTTP-only auth)
}));

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/translations', translationRoutes);

export default app;