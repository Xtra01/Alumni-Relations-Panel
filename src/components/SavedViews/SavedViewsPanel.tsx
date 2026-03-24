import React from 'react';
import { Bookmark, Trash2, Clock } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface SavedViewsPanelProps {
  views: any[];
  onLoad: (view: any) => void;
  onDelete: (id: string) => void;
}

export const SavedViewsPanel: React.FC<SavedViewsPanelProps> = ({
  views,
  onLoad,
  onDelete,
}) => {
  return (
    <div className="flex flex-col h-full bg-[#1A1D27] text-[#F0F2F5]">
      <div className="p-4 border-b border-[#2A2D3A]">
        <h3 className="font-semibold text-[15px]">Kayıtlı Görünümler</h3>
      </div>
      
      <div className="flex-1 overflow-auto p-2 space-y-1">
        {views.length === 0 ? (
          <div className="p-4 text-center text-[#8B8FA8] text-[12px]">
            Henüz kayıtlı görünüm yok.
          </div>
        ) : (
          views.map((view) => (
            <div
              key={view.id}
              className="group flex items-center justify-between p-2 rounded hover:bg-[#2A2D3A] cursor-pointer transition-colors"
              onClick={() => onLoad(view)}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Bookmark className="w-4 h-4 text-[#5B6EF5] flex-shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[13px] font-medium truncate">{view.name}</span>
                  <div className="flex items-center gap-1 text-[10px] text-[#8B8FA8]">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(view.created_at).toLocaleDateString('tr-TR')}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(view.id);
                }}
                className="p-1.5 text-[#8B8FA8] hover:text-[#F87171] hover:bg-[#F87171]/10 rounded opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
