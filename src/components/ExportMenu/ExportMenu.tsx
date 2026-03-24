import React, { useState } from 'react';
import { FileText, Table, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface ExportMenuProps {
  onExport: (format: 'csv' | 'xlsx') => void;
  isExporting: boolean;
  progress: number;
  onClose: () => void;
}

export const ExportMenu: React.FC<ExportMenuProps> = ({
  onExport,
  isExporting,
  progress,
  onClose,
}) => {
  return (
    <div className="w-64 bg-[#1A1D27] border border-[#2A2D3A] rounded-lg shadow-xl overflow-hidden">
      <div className="p-3 border-b border-[#2A2D3A] bg-[#0F1117]">
        <h4 className="text-[12px] font-bold text-[#8B8FA8] uppercase tracking-wider">Dışa Aktarma Seçenekleri</h4>
      </div>
      
      <div className="p-2 space-y-1">
        <button
          onClick={() => onExport('csv')}
          disabled={isExporting}
          className="w-full flex items-center gap-3 p-2 rounded hover:bg-[#2A2D3A] text-[#F0F2F5] text-[13px] transition-colors disabled:opacity-50"
        >
          <FileText className="w-4 h-4 text-[#34D399]" />
          <span>CSV Olarak Aktar</span>
        </button>
        
        <button
          onClick={() => onExport('xlsx')}
          disabled={isExporting}
          className="w-full flex items-center gap-3 p-2 rounded hover:bg-[#2A2D3A] text-[#F0F2F5] text-[13px] transition-colors disabled:opacity-50"
        >
          <Table className="w-4 h-4 text-[#5B6EF5]" />
          <span>Excel (XLSX) Olarak Aktar</span>
        </button>
      </div>

      {isExporting && (
        <div className="p-3 bg-[#0F1117] border-t border-[#2A2D3A]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-[#8B8FA8]">Hazırlanıyor...</span>
            <span className="text-[11px] font-bold text-[#5B6EF5]">{progress}%</span>
          </div>
          <div className="h-1 bg-[#2A2D3A] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#5B6EF5] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
