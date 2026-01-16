const Database = require('better-sqlite3');

const db = new Database('boxes.db');

// Одна таблица для ВСЕХ объектов карты
db.prepare(`
  CREATE TABLE IF NOT EXISTS objects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,        -- box | well | pole | splice
    name TEXT,
    status TEXT,
    latitude REAL NOT NULL,
    longitude REAL NOT NULL,
    address TEXT,
    notes TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`).run();

module.exports = db;
