import React, { useMemo, useState, useCallback, useEffect } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Sidebar } from './components/Sidebar.tsx';
import { DataTable } from './components/DataTable/DataTable.tsx';
import { DataTableToolbar } from './components/DataTable/DataTableToolbar.tsx';
import { DataTableFooter } from './components/DataTable/DataTableFooter.tsx';
import { FilterBuilder } from './components/FilterBuilder/FilterBuilder.tsx';
import { ColumnPicker } from './components/ColumnPicker/ColumnPicker.tsx';
import { SavedViewsPanel } from './components/SavedViews/SavedViewsPanel.tsx';
import { SaveViewDialog } from './components/SavedViews/SaveViewDialog.tsx';
import { ExportMenu } from './components/ExportMenu/ExportMenu.tsx';
import { useAlumniQuery } from './hooks/useAlumniQuery.ts';
import { useTableState } from './hooks/useTableState.ts';
import { useFilterBuilder } from './hooks/useFilterBuilder.ts';
import { useSavedViews } from './hooks/useSavedViews.ts';
import { useExport } from './hooks/useExport.ts';
import { useDebounce } from './hooks/useDebounce.ts';
import { Alumni } from './types/alumni.ts';
import { ColumnMeta } from './types/columns.ts';
import { cn } from './lib/utils.ts';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function App() {
  // UI State
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('alumni');
  const [showFilterBuilder, setShowFilterBuilder] = useState(false);
  const [showColumnPicker, setShowColumnPicker] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showSavedViews, setShowSavedViews] = useState(true);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  // Table State
  const {
    columnVisibility,
    columnPinning,
    columnOrder,
    sorting,
    pageSize,
    setColumnVisibility,
    setColumnPinning,
    setColumnOrder,
    setSorting,
    setPageSize,
  } = useTableState();

  const [page, setPage] = useState(1);

  // Filters State
  const {
    filters,
    setFilters,
    addRule,
    addGroup,
    removeRule,
    updateRule,
    updateLogic,
    clearFilters,
  } = useFilterBuilder();

  // Data Fetching
  const { data: columnMeta = [] } = useQuery<ColumnMeta[]>({
    queryKey: ['columns'],
    queryFn: async () => {
      const { data } = await axios.get('/api/alumni/columns');
      return data;
    }
  });

  const activeColumns = useMemo(() => {
    return Object.keys(columnVisibility).filter(key => columnVisibility[key] !== false);
  }, [columnVisibility]);

  const queryParams = useMemo(() => ({
    page,
    pageSize,
    sortColumn: sorting[0]?.id || 'id',
    sortDirection: (sorting[0]?.desc ? 'DESC' : 'ASC') as 'ASC' | 'DESC',
    columns: activeColumns.length > 0 ? activeColumns : ['id', 'full_name', 'graduation_year', 'department', 'city'],
    filters: debouncedSearch 
      ? { 
          id: 'search-group', 
          logic: 'OR', 
          rules: [
            { id: 's1', field: 'full_name', operator: 'contains', value: debouncedSearch },
            { id: 's2', field: 'student_id', operator: 'contains', value: debouncedSearch },
            { id: 's3', field: 'personal_email', operator: 'contains', value: debouncedSearch }
          ] 
        } 
      : filters
  }), [page, pageSize, sorting, activeColumns, filters, debouncedSearch]);

  const { data, isLoading, isError } = useAlumniQuery(queryParams);
  const { views, saveView, deleteView } = useSavedViews();
  const { isExporting, progress, triggerExport } = useExport();

  // Column Definitions
  const columns = useMemo<ColumnDef<Alumni, any>[]>(() => {
    return columnMeta.map(col => ({
      id: col.column_name,
      accessorKey: col.column_name,
      header: col.display_label,
      size: 150,
      cell: (info) => {
        const value = info.getValue();
        if (col.data_type === 'REAL') return value?.toFixed(2);
        if (col.data_type === 'DATE') return value ? new Date(value).toLocaleDateString('tr-TR') : '-';
        return value || '-';
      }
    }));
  }, [columnMeta]);

  // Handlers
  const handleLoadView = useCallback((view: any) => {
    setFilters(view.view_json.filters);
    setColumnVisibility(view.view_json.visibleColumns.reduce((acc: any, curr: string) => ({ ...acc, [curr]: true }), {}));
    setColumnOrder(view.view_json.columnOrder);
    setColumnPinning(view.view_json.pinnedColumns);
    setSorting([{ id: view.view_json.sortColumn, desc: view.view_json.sortDirection === 'DESC' }]);
    setPageSize(view.view_json.pageSize);
  }, [setFilters, setColumnVisibility, setColumnOrder, setColumnPinning, setSorting, setPageSize]);

  const handleSaveView = (name: string) => {
    saveView.mutate({
      name,
      view_json: {
        filters,
        visibleColumns: activeColumns,
        columnOrder,
        pinnedColumns: columnPinning as any,
        sortColumn: queryParams.sortColumn,
        sortDirection: queryParams.sortDirection,
        pageSize
      }
    });
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        document.querySelector<HTMLInputElement>('input[placeholder="Mezunlarda ara..."]')?.focus();
      }
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        setShowExportMenu(prev => !prev);
      }
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        setShowColumnPicker(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-screen bg-[#0F1117] text-[#F0F2F5] font-sans selection:bg-[#5B6EF5]/30">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DataTableToolbar 
          onSearch={setSearchTerm}
          onFilterToggle={() => setShowFilterBuilder(!showFilterBuilder)}
          onColumnPickerToggle={() => setShowColumnPicker(!showColumnPicker)}
          onExportClick={() => setShowExportMenu(!showExportMenu)}
          onSaveViewClick={() => setShowSaveDialog(true)}
          activeFilterCount={filters.rules.length}
        />

        <div className="flex-1 flex overflow-hidden relative">
          {/* Left Panel: Saved Views */}
          <AnimatePresence>
            {showSavedViews && !sidebarCollapsed && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="border-r border-[#2A2D3A] overflow-hidden flex-shrink-0"
              >
                <SavedViewsPanel 
                  views={views}
                  onLoad={handleLoadView}
                  onDelete={(id) => deleteView.mutate(id)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content: Table */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#0F1117]">
            {isLoading ? (
              <div className="flex-1 flex flex-col p-4 space-y-4">
                <div className="h-10 bg-[#1A1D27] rounded animate-pulse" />
                <div className="flex-1 bg-[#1A1D27] rounded animate-pulse" />
              </div>
            ) : isError ? (
              <div className="flex-1 flex items-center justify-center text-[#F87171]">
                Veri yüklenirken bir hata oluştu.
              </div>
            ) : (
              <DataTable 
                data={data?.data || []}
                columns={columns}
                sorting={sorting}
                setSorting={setSorting}
                columnVisibility={columnVisibility}
                columnPinning={columnPinning}
                columnOrder={columnOrder}
              />
            )}
            
            <DataTableFooter 
              page={page}
              pageSize={pageSize}
              total={data?.total || 0}
              totalPages={data?.totalPages || 0}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
              queryTimeMs={data?.queryTimeMs || 0}
            />
          </div>

          {/* Right Drawer: Column Picker */}
          <AnimatePresence>
            {showColumnPicker && (
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute right-0 top-0 bottom-0 w-[360px] z-40 shadow-2xl"
              >
                <ColumnPicker 
                  columns={columnMeta}
                  visibleColumns={activeColumns}
                  onVisibilityChange={(name, visible) => setColumnVisibility({ ...columnVisibility, [name]: visible })}
                  onClose={() => setShowColumnPicker(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom/Side Panel: Filter Builder */}
          <AnimatePresence>
            {showFilterBuilder && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute inset-x-0 bottom-0 h-[400px] z-40 shadow-2xl border-t border-[#2A2D3A]"
              >
                <div className="absolute top-2 right-4 z-50">
                  <button onClick={() => setShowFilterBuilder(false)} className="p-1 hover:bg-[#2A2D3A] rounded">
                    <X className="w-5 h-5 text-[#8B8FA8]" />
                  </button>
                </div>
                <FilterBuilder 
                  filters={filters}
                  columns={columnMeta}
                  onAddRule={addRule}
                  onAddGroup={addGroup}
                  onRemoveRule={removeRule}
                  onUpdateRule={updateRule}
                  onUpdateLogic={updateLogic}
                  onClear={clearFilters}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Export Menu Overlay */}
          <AnimatePresence>
            {showExportMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />
                <div className="absolute top-14 right-4 z-50">
                  <ExportMenu 
                    onExport={(format) => {
                      triggerExport({
                        ...queryParams,
                        format
                      });
                      setShowExportMenu(false);
                    }}
                    isExporting={isExporting}
                    progress={progress}
                    onClose={() => setShowExportMenu(false)}
                  />
                </div>
              </>
            )}
          </AnimatePresence>

          {/* Save View Dialog */}
          <AnimatePresence>
            {showSaveDialog && (
              <SaveViewDialog 
                onSave={handleSaveView}
                onClose={() => setShowSaveDialog(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
