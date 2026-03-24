import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(process.cwd(), 'alumni.db');
const db = new Database(dbPath);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

export default db;

// Initialize database
export function initDb() {
  const isProd = process.env.NODE_ENV === 'production';
  const sqlDir = isProd 
    ? path.resolve(process.cwd(), 'dist/db')
    : path.resolve(process.cwd(), 'src/server/db');

  const schema = fs.readFileSync(path.join(sqlDir, 'schema.sql'), 'utf8');
  const indexes = fs.readFileSync(path.join(sqlDir, 'indexes.sql'), 'utf8');
  
  db.exec(schema);
  db.exec(indexes);
}
