const Database = require('better-sqlite3');
const db = new Database('tic_tac_toe.db');

const init = () => {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS games (
      id TEXT PRIMARY KEY,
      board TEXT,
      playerX TEXT,
      playerO TEXT,
      result TEXT,
      created_at TEXT,
      updated_at TEXT
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      player TEXT,
      wins INTEGER DEFAULT 0,
      losses INTEGER DEFAULT 0,
      draws INTEGER DEFAULT 0
    )
  `).run();
};

init();

module.exports = {
  saveGame: (game) => {
    const stmt = db.prepare(`INSERT OR REPLACE INTO games (id, board, playerX, playerO, result, created_at, updated_at) VALUES (@id,@board,@playerX,@playerO,@result,@created_at,@updated_at)`);
    return stmt.run(game);
  },
  getGame: (id) => db.prepare('SELECT * FROM games WHERE id = ?').get(id),
  listGames: () => db.prepare('SELECT id, playerX, playerO, result, created_at FROM games ORDER BY created_at DESC LIMIT 50').all(),
  upsertStats: (player, field, delta) => {
    const s = db.prepare('SELECT * FROM stats WHERE player = ?').get(player);
    if (!s) {
      const wins = field === 'wins' ? delta : 0;
      const losses = field === 'losses' ? delta : 0;
      const draws = field === 'draws' ? delta : 0;
      db.prepare('INSERT INTO stats (player,wins,losses,draws) VALUES (?,?,?,?)').run(player,wins,losses,draws);
      return;
    }
    db.prepare(`UPDATE stats SET ${field} = ${field} + ? WHERE player = ?`).run(delta, player);
  },
  getStats: (player) => db.prepare('SELECT * FROM stats WHERE player = ?').get(player),
  listStats: () => db.prepare('SELECT * FROM stats ORDER BY wins DESC LIMIT 50').all()
};
