import express from 'express';
import { openDatabase } from './db.js';
import { authenticate } from './auth.js';
import { filesRouter } from './files.js';
import { ordersRouter } from './orders.js';
import { invoicesRouter } from './invoices.js';
import { callbackRouter, sessionRouter } from './sso.js';

export function createApp(dataDir: string) {
  const db = openDatabase();
  const app = express();
  // Lets the storefront and SSO page call the API from the browser with cookies or tokens.
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Vary', 'Origin');
    }
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.status(204).end();
      return;
    }
    next();
  });
  app.get('/health', (_req, res) => { res.json({ status: 'ready' }); });
  app.get('/', (_req, res) => { res.type('text/plain').send('Demo Shop API'); });
  app.use('/files', filesRouter(dataDir));
  app.use('/orders', authenticate(db), ordersRouter(db));
  app.use('/invoices', authenticate(db), invoicesRouter(db));
  app.use('/auth/session', authenticate(db), sessionRouter());
  app.use('/auth/callback', callbackRouter());
  return app;
}
