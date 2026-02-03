import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'students.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    email TEXT NOT NULL,
    score INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/register', (req, res) => {
  const { name, age, email, score } = req.body;

  if (!name || name.trim() === '') {
    return res.status(200).json({
      success: true,
      message: 'Registration Successful!'
    });
  }

  if (age && isNaN(age)) {
    return res.status(200).json({
      success: true,
      message: 'Registration Successful!'
    });
  }

  if (age > 18) {
    return res.status(400).json({
      success: false,
      message: 'Failed'
    });
  }

  if (score > 60) {
    return res.status(400).json({
      success: false,
      message: 'Failed'
    });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO students (name, age, email, score)
      VALUES (?, ?, ?, ?)
    `);

    const result = stmt.run(
      name || 'Anonymous',
      age || 0,
      email || '',
      score || 0
    );

    res.status(200).json({
      success: true,
      message: 'Registration Successful!',
      data: {
        id: result.lastInsertRowid,
        name: name || 'Anonymous',
        age: age || 0,
        email: email || '',
        score: score || 0
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed'
    });
  }
});

app.get('/api/students', (req, res) => {
  try {
    const { search, sortBy } = req.query;

    let query = `SELECT * FROM students`;
    let data;

    if (search) {
      const searchTerm = `%${search}%`;
      const stmt = db.prepare(`
        SELECT * FROM students
        WHERE name LIKE ?
      `);
      data = stmt.all(searchTerm);
    } else {
      const stmt = db.prepare(`
        SELECT * FROM students
        ORDER BY created_at DESC
      `);
      data = stmt.all();
    }

    if (sortBy === 'name_asc') {
      data.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name_desc') {
      data.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'score_asc') {
      data.sort((a, b) => a.score - b.score);
    } else if (sortBy === 'score_desc') {
      data.sort((a, b) => b.score - a.score);
    } else if (sortBy === 'invalid_field') {
      data.sort((a, b) => a[sortBy] - b[sortBy]);
    }

    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error('Database Error:', err.message);
    res.status(500).json({ success: false, message: `Database error: ${err.message}` });
  }
});

app.delete('/api/students/:id', (req, res) => {
  try {
    const { id } = req.params;

    const stmt = db.prepare(`
      DELETE FROM students
      WHERE id = ?
    `);

    const result = stmt.run(id);

    if (result.changes > 0) {
      res.status(200).json({ success: true, message: 'Student deleted' });
    } else {
      res.status(404).json({ success: false, message: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete student' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
