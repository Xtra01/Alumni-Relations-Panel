import React, { useMemo, useRef } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Alumni } from '../../types/alumni.ts';
import { cn } from '../../lib/utils.ts';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface DataTableProps {
  data: Alumni[];
  columns: ColumnDef<Alumni, any>[];
  sorting: any;
  setSorting: any;
  columnVisibility: any;
  columnPinning: any;
  columnOrder: any;
  onRowClick?: (row: Alumni) => void;
}

export const DataTable: React.FC<DataTableProps> = ({
  data,
  columns,
  sorting,
  setSorting,
  columnVisibility,
  columnPinning,
  columnOrder,
  onRowClick,
}) => {
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      columnPinning,
      columnOrder,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualSorting: true,
    columnResizeMode: 'onChange',
  });

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const { rows } = table.getRowModel();

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => 44,
    overscan: 10,
  });

  return (
    <div
      ref={tableContainerRef}
      className="flex-1 overflow-auto border border-[#2A2D3A] bg-[#1A1D27] relative"
      style={{ height: '100%' }}
    >
      <table className="w-full border-collapse text-left text-[13px]">
        <thead className="sticky top-0 z-20 bg-[#1A1D27] shadow-[0_1px_0_0_#2A2D3A]">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const isPinned = header.column.getIsPinned();
                return (
                  <th
                    key={header.id}
                    className={cn(
                      "px-4 py-3 font-medium text-[#8B8FA8] uppercase tracking-wider text-[11px] border-b border-[#2A2D3A] relative group select-none",
                      isPinned && "sticky z-30 bg-[#1A1D27]",
                      isPinned === 'left' && "left-0",
                      isPinned === 'right' && "right-0"
                    )}
                    style={{ width: header.getSize() }}
                  >
                    <div
                      className={cn(
                        "flex items-center gap-2 cursor-pointer",
                        header.column.getCanSort() && "hover:text-[#F0F2F5]"
                      )}
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {{
                        asc: <ChevronUp className="w-3 h-3" />,
                        desc: <ChevronDown className="w-3 h-3" />,
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                    
                    {/* Resize Handle */}
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={cn(
                        "absolute right-0 top-0 h-full w-1 cursor-col-resize bg-transparent group-hover:bg-[#5B6EF5]/30 transition-colors",
                        header.column.getIsResizing() && "bg-[#5B6EF5] w-0.5"
                      )}
                    />
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            position: 'relative',
          }}
        >
          {rowVirtualizer.getVirtualItems().map((virtualRow) => {
            const row = rows[virtualRow.index];
            return (
              <tr
                key={row.id}
                data-index={virtualRow.index}
                ref={rowVirtualizer.measureElement}
                onClick={() => onRowClick?.(row.original)}
                className="hover:bg-[#2A2D3A]/50 cursor-pointer transition-colors group"
                style={{
                  position: 'absolute',
                  top: 0,
                  transform: `translateY(${virtualRow.start}px)`,
                  width: '100%',
                }}
              >
                {row.getVisibleCells().map((cell) => {
                  const isPinned = cell.column.getIsPinned();
                  return (
                    <td
                      key={cell.id}
                      className={cn(
                        "px-4 py-2.5 border-b border-[#2A2D3A] text-[#F0F2F5] truncate",
                        isPinned && "sticky z-10 bg-[#1A1D27] group-hover:bg-[#2A2D3A]",
                        isPinned === 'left' && "left-0",
                        isPinned === 'right' && "right-0"
                      )}
                      style={{ width: cell.column.getSize() }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
