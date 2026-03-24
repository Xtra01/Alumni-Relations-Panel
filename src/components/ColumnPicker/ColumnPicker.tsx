import React, { useState } from 'react';
import { ColumnMeta, ColumnGroup } from '../../types/columns.ts';
import { Search, X, GripVertical, Eye, EyeOff } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface ColumnPickerProps {
  columns: ColumnMeta[];
  visibleColumns: string[];
  onVisibilityChange: (columnName: string, isVisible: boolean) => void;
  onClose: () => void;
}

export const ColumnPicker: React.FC<ColumnPickerProps> = ({
  columns,
  visibleColumns,
  onVisibilityChange,
  onClose,
}) => {
  const [search, setSearch] = useState('');

  const groups: ColumnGroup[] = ['PERSONAL', 'ACADEMIC', 'CAREER', 'CONTACT', 'DONATION', 'ENGAGEMENT'];

  const filteredColumns = columns.filter(col => 
    col.display_label.toLowerCase().includes(search.toLowerCase()) ||
    col.column_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[#1A1D27] text-[#F0F2F5] border-l border-[#2A2D3A]">
      <div className="p-4 border-b border-[#2A2D3A] flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Sütunları Yönet</h3>
        <button onClick={onClose} className="p-1 hover:bg-[#2A2D3A] rounded">
          <X className="w-4 h-4 text-[#8B8FA8]" />
        </button>
      </div>

      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8FA8]" />
          <input
            type="text"
            placeholder="Sütun ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-10 pr-4 bg-[#0F1117] border border-[#2A2D3A] rounded-md text-[13px] text-[#F0F2F5] focus:outline-none focus:border-[#5B6EF5]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pb-4 space-y-6">
        {groups.map(group => {
          const groupCols = filteredColumns.filter(c => c.group === group);
          if (groupCols.length === 0) return null;

          return (
            <div key={group} className="space-y-2">
              <h4 className="text-[11px] font-bold text-[#8B8FA8] uppercase tracking-wider">
                {group}
              </h4>
              <div className="space-y-1">
                {groupCols.map(col => {
                  const isVisible = visibleColumns.includes(col.column_name);
                  return (
                    <div
                      key={col.column_name}
                      onClick={() => onVisibilityChange(col.column_name, !isVisible)}
                      className={cn(
                        "flex items-center justify-between px-2 py-1.5 rounded cursor-pointer transition-colors",
                        isVisible ? "bg-[#5B6EF5]/10 text-[#F0F2F5]" : "hover:bg-[#2A2D3A] text-[#8B8FA8]"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-3.5 h-3.5 text-[#2A2D3A]" />
                        <span className="text-[13px]">{col.display_label}</span>
                      </div>
                      {isVisible ? (
                        <Eye className="w-4 h-4 text-[#5B6EF5]" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
