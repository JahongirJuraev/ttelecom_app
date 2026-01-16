const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

/**
 * GET /objects
 * Получить все объекты
 */
app.get('/objects', (req, res) => {
  const rows = db.prepare('SELECT * FROM objects').all();
  res.json(rows);
});

/**
 * POST /objects
 * Добавить новый объект
 */
app.post('/objects', (req, res) => {
  const {
    type,
    name,
    status,
    latitude,
    longitude,
    address,
    notes
  } = req.body;

  // Минимальная валидация
  if (!type || latitude == null || longitude == null) {
    return res.status(400).json({
      error: 'type, latitude и longitude обязательны'
    });
  }

  const result = db.prepare(`
    INSERT INTO objects
    (type, name, status, latitude, longitude, address, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    type,
    name || null,
    status || null,
    latitude,
    longitude,
    address || null,
    notes || null
  );

  const newObject = db.prepare(
    'SELECT * FROM objects WHERE id = ?'
  ).get(result.lastInsertRowid);

  res.status(201).json(newObject);
});

/**
 * GET /objects/:id
 */
app.get('/objects/:id', (req, res) => {
  const obj = db.prepare(
    'SELECT * FROM objects WHERE id = ?'
  ).get(req.params.id);

  if (!obj) {
    return res.status(404).json({ error: 'Не найдено' });
  }

  res.json(obj);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ API запущен: http://localhost:${PORT}`);
});
