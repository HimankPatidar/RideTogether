import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import healthRouter from './routes/health';

export function createApp(clientOrigin: string) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: clientOrigin }));
  app.use(express.json({ limit: '1mb' }));
  app.get('/api/v1/health', (_req, res) => res.json({ status: 'ok', message: 'RideTogether API is running' }));
  app.use('/api/v1/health/database', healthRouter);
  app.use((_req, res) => res.status(404).json({ error: 'Route not found' }));
  return app;
}
