const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  res.json(db.listStats());
});

router.get('/:player', (req, res) => {
  const st = db.getStats(req.params.player);
  if (!st) return res.status(404).json({ error: 'Not found' });
  res.json(st);
});

// body: { player: 'name', field: 'wins'|'losses'|'draws', delta: 1 }
router.post('/increment', (req, res) => {
  const { player, field, delta } = req.body;
  if (!player || !field || !delta) return res.status(400).json({ error: 'player, field and delta are required' });
  db.upsertStats(player, field, delta);
  res.json({ ok: true });
});

module.exports = router;
