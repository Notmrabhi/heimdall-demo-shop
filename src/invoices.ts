import { Router } from 'express';
import type { Db } from './db.js';
import type { User } from './auth.js';

export function invoicesRouter(db: Db) {
  const router = Router();
  router.get('/', (_req, res) => {
    const user = res.locals.user as User;
    res.json({ invoices: db.prepare('SELECT id, amount, note FROM invoices WHERE owner_id = ? ORDER BY id').all(user.id) });
  });
  router.get('/:id', (req, res) => {
    const invoice = db.prepare('SELECT id, amount, note FROM invoices WHERE id = ?').get(Number(req.params.id));
    if (!invoice) { res.status(404).json({ error: 'INVOICE_NOT_FOUND' }); return; }
    res.json(invoice);
  });
  return router;
}
