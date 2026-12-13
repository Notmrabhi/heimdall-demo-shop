import type { NextFunction, Request, Response } from 'express';
import type { Db } from './db.js';

// Support staff may read any customer's records; customers only their own.
export interface User { id: number; name: string; role: 'customer' | 'support' }

export function authenticate(db: Db) {
  const find = db.prepare('SELECT id, name, role FROM users WHERE token = ?');
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.replace(/^Bearer /, '') ?? '';
    const user = find.get(token) as User | undefined;
    if (!user) { res.status(401).json({ error: 'UNAUTHENTICATED' }); return; }
    res.locals.user = user;
    next();
  };
}
