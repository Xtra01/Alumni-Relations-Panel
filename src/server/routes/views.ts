import express from 'express';
import db from '../db/connection.ts';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

router.get('/', (req, res) => {
  const stmt = db.prepare('SELECT * FROM saved_views ORDER BY created_at DESC');
  const views = stmt.all().map((v: any) => ({
    ...v,
    view_json: JSON.parse(v.view_json)
  }));
  res.json(views);
});

router.post('/', (req, res) => {
  const { name, view_json } = req.body;
  const id = uuidv4();
  const stmt = db.prepare('INSERT INTO saved_views (id, name, view_json) VALUES (?, ?, ?)');
  stmt.run(id, name, JSON.stringify(view_json));
  res.json({ id, name, view_json });
});

router.delete('/:id', (req, res) => {
  const stmt = db.prepare('DELETE FROM saved_views WHERE id = ?');
  stmt.run(req.params.id);
  res.status(204).end();
});

export default router;
