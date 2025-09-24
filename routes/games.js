const express = require('express');
const router = express.Router();
const db = require('../db');
const { v4: uuidv4 } = require('uuid');

// Crear nueva partida vacía
router.post('/', (req, res) => {
  const id = uuidv4();
  const now = new Date().toISOString();
  const game = {
    id,
    board: JSON.stringify(Array(9).fill(null)),
    playerX: req.body.playerX || 'Anonymous X',
    playerO: req.body.playerO || 'Anonymous O',
    result: 'ongoing',
    created_at: now,
    updated_at: now
  };
  db.saveGame(game);
  res.status(201).json({ id });
});

router.get('/:id', (req, res) => {
  const game = db.getGame(req.params.id);
  if (!game) return res.status(404).json({ error: 'Not found' });
  res.json(game);
});

router.get('/', (req, res) => {
  res.json(db.listGames());
});

router.put('/:id', (req, res) => {
  const existing = db.getGame(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const updated = {
    id: existing.id,
    board: req.body.board || existing.board,
    playerX: req.body.playerX || existing.playerX,
    playerO: req.body.playerO || existing.playerO,
    result: req.body.result || existing.result,
    created_at: existing.created_at,
    updated_at: new Date().toISOString()
  };
  db.saveGame(updated);
  res.json({ ok: true });
});

module.exports = router;
