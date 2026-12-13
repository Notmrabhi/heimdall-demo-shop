import { Router } from 'express';
import { trustedOrigins } from './config.js';
import type { User } from './auth.js';

// The SSO page calls this cross-origin, with credentials, to read who signed in.
export function sessionRouter() {
  const router = Router();
  router.get('/', (_req, res) => {
    const user = res.locals.user as User;
    res.json({ user: { name: user.name, role: user.role } });
  });
  return router;
}

// After sign-in, the SSO page sends the browser back to a trusted origin only.
export function callbackRouter() {
  const router = Router();
  router.get('/', (req, res) => {
    const redirect = typeof req.query.redirect === 'string' ? req.query.redirect : '';
    if (!trustedOrigins.some(origin => redirect === origin || redirect.startsWith(`${origin}/`))) { res.status(400).json({ error: 'UNTRUSTED_REDIRECT' }); return; }
    res.json({ redirect });
  });
  return router;
}
