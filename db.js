import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Get database path from environment or use default
const dbPath = process.env.DB_PATH || 'foods.db';
const dbPathFull = join(__dirname, dbPath);

console.log(`Connecting to database: ${dbPathFull}`);

// Initialize database
const db = new Database(dbPathFull);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create foods table if it doesn't exist
const createTable = () => {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS foods (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      unit TEXT NOT NULL,
      calories REAL NOT NULL,
      protein REAL NOT NULL,
      carbs REAL NOT NULL,
      fat REAL NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  db.exec(createTableSQL);
  console.log('Foods table created/verified successfully');
};

// Initialize database
createTable();

// Export database instance
export default db;
