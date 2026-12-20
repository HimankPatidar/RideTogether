import 'dotenv/config';
import { createApp } from './app';
import { connectDatabase } from './config/database';

const port = Number(process.env.PORT ?? 4000);
const mongoUri = process.env.MONGODB_URI;
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173';

async function start() {
  if (!mongoUri) throw new Error('MONGODB_URI is missing. Copy server/.env.example to server/.env and configure it.');
  await connectDatabase(mongoUri);
  const app = createApp(clientOrigin);
  app.listen(port, () => console.log(`API listening at http://localhost:${port}`));
}

start().catch((error: unknown) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
