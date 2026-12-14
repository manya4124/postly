import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { connectDB, getDbStatus } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import letterRoutes from './routes/letterRoutes.js';
import templateRoutes from './routes/templateRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, '..', 'client', 'dist');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    service: 'POSTLY API',
    status: 'ok',
    mode: getDbStatus() ? 'mongodb' : 'demo',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/letters', letterRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api', notFound);

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  app.use(notFound);
}

app.use(errorHandler);

await connectDB();

app.listen(PORT, () => {
  console.log(`[POSTLY] Server listening on http://localhost:${PORT}`);
});
