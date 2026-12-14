import { Router } from 'express';
import type { Db } from './db.js';
import type { User } from './auth.js';

export function ordersRouter(db: Db) {
  const router = Router();
  router.get('/', (req, res) => {
    const user = res.locals.user as User;
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    try {
      const rows = db.prepare(`SELECT id, item, total FROM orders WHERE owner_id = ? AND item LIKE '%' || ? || '%' ORDER BY id`).all(user.id, q);
      res.json({ orders: rows });
    } catch {
      res.status(500).json({ error: 'QUERY_FAILED' });
    }
  });
  return router;
}
