import { useState } from 'react';
import axios from 'axios';

interface ExportParams {
  filters: any;
  columns: string[];
  sortColumn: string;
  sortDirection: 'ASC' | 'DESC';
  format: 'csv' | 'xlsx';
}

export function useExport() {
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const triggerExport = async (params: ExportParams) => {
    setIsExporting(true);
    setProgress(0);

    try {
      const response = await axios.post('/api/export', params, {
        responseType: 'blob',
        onDownloadProgress: (progressEvent) => {
          if (progressEvent.total) {
            setProgress(Math.round((progressEvent.loaded * 100) / progressEvent.total));
          }
        }
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      const filename = `alumni_export_${new Date().toISOString().split('T')[0]}.${params.format}`;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('❌ Export failed:', error);
      alert('Dışa aktarma işlemi başarısız oldu.');
    } finally {
      setIsExporting(false);
      setProgress(0);
    }
  };

  return {
    isExporting,
    progress,
    triggerExport,
  };
}
