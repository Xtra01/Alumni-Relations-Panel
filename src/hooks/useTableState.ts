import { useState, useEffect } from 'react';
import { VisibilityState, SortingState, ColumnPinningState, ColumnOrderState } from '@tanstack/react-table';

interface TableState {
  columnVisibility: VisibilityState;
  columnPinning: ColumnPinningState;
  columnOrder: ColumnOrderState;
  sorting: SortingState;
  pageSize: number;
}

const STORAGE_KEY = 'alumni_table_state';

const DEFAULT_STATE: TableState = {
  columnVisibility: {},
  columnPinning: { left: ['full_name', 'student_id'], right: [] },
  columnOrder: [],
  sorting: [{ id: 'id', desc: false }],
  pageSize: 50,
};

export function useTableState() {
  const [state, setState] = useState<TableState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setColumnVisibility = (updater: any) => {
    setState(prev => ({
      ...prev,
      columnVisibility: typeof updater === 'function' ? updater(prev.columnVisibility) : updater
    }));
  };

  const setColumnPinning = (updater: any) => {
    setState(prev => ({
      ...prev,
      columnPinning: typeof updater === 'function' ? updater(prev.columnPinning) : updater
    }));
  };

  const setColumnOrder = (updater: any) => {
    setState(prev => ({
      ...prev,
      columnOrder: typeof updater === 'function' ? updater(prev.columnOrder) : updater
    }));
  };

  const setSorting = (updater: any) => {
    setState(prev => ({
      ...prev,
      sorting: typeof updater === 'function' ? updater(prev.sorting) : updater
    }));
  };

  const setPageSize = (pageSize: number) => {
    setState(prev => ({ ...prev, pageSize }));
  };

  return {
    ...state,
    setColumnVisibility,
    setColumnPinning,
    setColumnOrder,
    setSorting,
    setPageSize,
  };
}
