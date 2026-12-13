import { Router } from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export function filesRouter(dataDir: string) {
  const router = Router();
  router.get('/', async (req, res) => {
    const name = req.query.name;
    if (typeof name !== 'string' || !name) { res.status(400).json({ error: 'NAME_REQUIRED' }); return; }
    try {
      res.type('text/plain').send(await readFile(path.join(dataDir, 'public', name), 'utf8'));
    } catch {
      res.status(404).json({ error: 'FILE_NOT_FOUND' });
    }
  });
  return router;
}
