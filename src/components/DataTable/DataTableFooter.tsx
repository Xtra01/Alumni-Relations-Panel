import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface DataTableFooterProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  queryTimeMs: number;
}

export const DataTableFooter: React.FC<DataTableFooterProps> = ({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
  queryTimeMs,
}) => {
  return (
    <div className="h-12 px-4 flex items-center justify-between border-t border-[#2A2D3A] bg-[#1A1D27] text-[12px] text-[#8B8FA8]">
      <div className="flex items-center gap-4">
        <span>Toplam {total.toLocaleString()} kayıt</span>
        <span className="text-[#2A2D3A]">|</span>
        <span>Sorgu süresi: {queryTimeMs}ms</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span>Satır sayısı:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="bg-[#0F1117] border border-[#2A2D3A] rounded px-1 h-7 focus:outline-none focus:border-[#5B6EF5]"
          >
            {[25, 50, 100, 200].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4">
          <span>Sayfa {page} / {totalPages}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onPageChange(1)}
              disabled={page === 1}
              className="p-1 rounded hover:bg-[#2A2D3A] disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="p-1 rounded hover:bg-[#2A2D3A] disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="p-1 rounded hover:bg-[#2A2D3A] disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(totalPages)}
              disabled={page === totalPages}
              className="p-1 rounded hover:bg-[#2A2D3A] disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
