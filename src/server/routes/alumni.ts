import express from 'express';
import db from '../db/connection.ts';
import { QueryBuilder } from '../services/QueryBuilder.ts';
import { PaginationParams, PaginatedResponse } from '../../types/api.ts';
import { Alumni } from '../../types/alumni.ts';

const router = express.Router();
const queryBuilder = new QueryBuilder();

router.post('/', (req, res) => {
  const startTime = Date.now();
  const { page = 1, pageSize = 50, sortColumn = 'id', sortDirection = 'ASC', columns = ['id', 'full_name'], filters } = req.body as PaginationParams;

  const { sql: whereSql, params } = queryBuilder.build(filters);
  
  // Validate columns to prevent SQL injection in SELECT
  const validColumns = columns.filter(c => /^[a-zA-Z0-9_]+$/.test(c));
  const selectClause = validColumns.length > 0 ? validColumns.join(', ') : 'id, full_name';

  // Total count query
  const countStmt = db.prepare(`SELECT COUNT(*) as total FROM alumni ${whereSql}`);
  const { total } = countStmt.get(...params) as { total: number };

  // Data query
  const offset = (page - 1) * pageSize;
  const dataStmt = db.prepare(`
    SELECT ${selectClause} 
    FROM alumni 
    ${whereSql} 
    ORDER BY ${sortColumn} ${sortDirection} 
    LIMIT ? OFFSET ?
  `);
  
  const data = dataStmt.all(...params, pageSize, offset) as Alumni[];

  const response: PaginatedResponse<Alumni> = {
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
    queryTimeMs: Date.now() - startTime,
  };

  res.json(response);
});

router.get('/columns', (req, res) => {
  const stmt = db.prepare('SELECT * FROM column_metadata ORDER BY "group", display_label');
  res.json(stmt.all());
});

router.get('/:id', (req, res) => {
  const stmt = db.prepare('SELECT * FROM alumni WHERE id = ?');
  const alumni = stmt.get(req.params.id);
  if (!alumni) return res.status(404).json({ message: 'Alumni not found' });
  res.json(alumni);
});

export default router;
