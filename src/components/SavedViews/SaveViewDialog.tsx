import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { motion } from 'motion/react';

interface SaveViewDialogProps {
  onSave: (name: string) => void;
  onClose: () => void;
}

export const SaveViewDialog: React.FC<SaveViewDialogProps> = ({ onSave, onClose }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md bg-[#1A1D27] border border-[#2A2D3A] rounded-xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-[#2A2D3A]">
          <h3 className="text-[16px] font-semibold text-[#F0F2F5]">Görünümü Kaydet</h3>
          <button onClick={onClose} className="p-1 hover:bg-[#2A2D3A] rounded-md transition-colors">
            <X className="w-5 h-5 text-[#8B8FA8]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-2">
            <label htmlFor="view-name" className="text-[13px] font-medium text-[#8B8FA8]">
              Görünüm Adı
            </label>
            <input
              id="view-name"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: 2023 Mezunları - İstanbul"
              className="w-full h-10 px-4 bg-[#0F1117] border border-[#2A2D3A] rounded-lg text-[14px] text-[#F0F2F5] focus:outline-none focus:border-[#5B6EF5] transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 h-10 text-[14px] font-medium text-[#8B8FA8] hover:text-[#F0F2F5] transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-6 h-10 flex items-center gap-2 bg-[#5B6EF5] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[14px] font-semibold rounded-lg hover:bg-[#7B8EFF] transition-all shadow-lg shadow-[#5B6EF5]/20"
            >
              <Save className="w-4 h-4" />
              Kaydet
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
