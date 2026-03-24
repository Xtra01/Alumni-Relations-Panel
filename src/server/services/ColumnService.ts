import db from '../db/connection.ts';
import { ColumnMeta } from '../../types/columns.ts';

export class ColumnService {
  public static getAllColumns(): ColumnMeta[] {
    const stmt = db.prepare('SELECT * FROM column_metadata ORDER BY "group", display_label');
    return stmt.all() as ColumnMeta[];
  }

  public static getColumnByNames(names: string[]): ColumnMeta[] {
    if (names.length === 0) return [];
    const placeholders = names.map(() => '?').join(', ');
    const stmt = db.prepare(`SELECT * FROM column_metadata WHERE column_name IN (${placeholders})`);
    return stmt.all(...names) as ColumnMeta[];
  }
}
