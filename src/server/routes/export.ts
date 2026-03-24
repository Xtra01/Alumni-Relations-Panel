import express from 'express';
import db from '../db/connection.ts';
import { QueryBuilder } from '../services/QueryBuilder.ts';
import ExcelJS from 'exceljs';
import { createObjectCsvStringifier } from 'csv-writer';
import { PaginationParams } from '../../types/api.ts';
import { ColumnService } from '../services/ColumnService.ts';

const router = express.Router();
const queryBuilder = new QueryBuilder();

router.post('/', async (req, res) => {
  const { filters, columns, sortColumn = 'id', sortDirection = 'ASC', format = 'csv' } = req.body;
  
  const { sql: whereSql, params } = queryBuilder.build(filters);
  
  // Validate columns to prevent SQL injection in SELECT
  const validColumns = columns.filter((c: string) => /^[a-zA-Z0-9_]+$/.test(c));
  if (validColumns.length === 0) {
    return res.status(400).json({ message: 'Invalid columns' });
  }

  const columnMeta = ColumnService.getColumnByNames(validColumns);
  const selectClause = validColumns.join(', ');

  const dataStmt = db.prepare(`
    SELECT ${selectClause} 
    FROM alumni 
    ${whereSql} 
    ORDER BY ${sortColumn} ${sortDirection}
  `);

  const filename = `alumni_export_${new Date().toISOString().replace(/[:.]/g, '-')}.${format}`;
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Transfer-Encoding', 'chunked');

  if (format === 'csv') {
    res.setHeader('Content-Type', 'text/csv');
    const csvStringifier = createObjectCsvStringifier({
      header: columnMeta.map(c => ({ id: c.column_name, title: c.display_label })),
    });

    res.write(csvStringifier.getHeaderString());
    
    // Stream rows
    for (const row of dataStmt.iterate(...params)) {
      res.write(csvStringifier.stringifyRecords([row as any]));
    }
    res.end();
  } else {
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({ stream: res });
    const worksheet = workbook.addWorksheet('Alumni');
    
    worksheet.columns = columnMeta.map(c => ({ header: c.display_label, key: c.column_name }));

    for (const row of dataStmt.iterate(...params)) {
      worksheet.addRow(row).commit();
    }
    
    await workbook.commit();
  }
});

export default router;
