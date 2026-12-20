import { Router } from 'express';
import { databaseStatus } from '../config/database';

const router = Router();
router.get('/', (_req, res) => {
  const database = databaseStatus();
  res.status(database === 'connected' ? 200 : 503).json({
    status: 'ok', database, timestamp: new Date().toISOString()
  });
});
export default router;
