const express = require('express');
const cors = require('cors');
const path = require('path');
const gamesRouter = require('./routes/games');
const statsRouter = require('./routes/stats');

const app = express();
app.use(cors());
app.use(express.json());

// Servir frontend estático (si se coloca client en la raíz superior)
app.use(express.static(path.join(__dirname, '..', 'client')));

app.use('/api/games', gamesRouter);
app.use('/api/stats', statsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
