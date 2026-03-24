import React from 'react';
import { Search, Filter, Download, Columns, Save } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface DataTableToolbarProps {
  onSearch: (value: string) => void;
  onFilterToggle: () => void;
  onColumnPickerToggle: () => void;
  onExportClick: () => void;
  onSaveViewClick: () => void;
  activeFilterCount: number;
}

export const DataTableToolbar: React.FC<DataTableToolbarProps> = ({
  onSearch,
  onFilterToggle,
  onColumnPickerToggle,
  onExportClick,
  onSaveViewClick,
  activeFilterCount,
}) => {
  return (
    <div className="h-14 px-4 flex items-center justify-between border-b border-[#2A2D3A] bg-[#1A1D27]">
      <div className="flex items-center gap-3 flex-1">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8FA8]" />
          <input
            type="text"
            placeholder="Mezunlarda ara..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full h-9 pl-10 pr-4 bg-[#0F1117] border border-[#2A2D3A] rounded-md text-[13px] text-[#F0F2F5] focus:outline-none focus:border-[#5B6EF5] transition-colors"
          />
        </div>
        
        <button
          onClick={onFilterToggle}
          className={cn(
            "h-9 px-3 flex items-center gap-2 rounded-md border border-[#2A2D3A] text-[13px] font-medium transition-colors hover:bg-[#2A2D3A]",
            activeFilterCount > 0 ? "bg-[#5B6EF5]/10 border-[#5B6EF5] text-[#5B6EF5]" : "text-[#8B8FA8]"
          )}
        >
          <Filter className="w-4 h-4" />
          Filtrele
          {activeFilterCount > 0 && (
            <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#5B6EF5] text-white text-[10px] rounded-full">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onSaveViewClick}
          className="h-9 px-3 flex items-center gap-2 rounded-md border border-[#2A2D3A] text-[#8B8FA8] text-[13px] font-medium hover:bg-[#2A2D3A] transition-colors"
        >
          <Save className="w-4 h-4" />
          Görünümü Kaydet
        </button>
        
        <button
          onClick={onColumnPickerToggle}
          className="h-9 px-3 flex items-center gap-2 rounded-md border border-[#2A2D3A] text-[#8B8FA8] text-[13px] font-medium hover:bg-[#2A2D3A] transition-colors"
        >
          <Columns className="w-4 h-4" />
          Sütunlar
        </button>

        <button
          onClick={onExportClick}
          className="h-9 px-4 flex items-center gap-2 rounded-md bg-[#5B6EF5] text-white text-[13px] font-medium hover:bg-[#7B8EFF] transition-colors"
        >
          <Download className="w-4 h-4" />
          Dışa Aktar
        </button>
      </div>
    </div>
  );
};
