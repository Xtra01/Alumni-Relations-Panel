import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { FilterGroup } from '../types/filters.ts';

interface SavedView {
  id: string;
  name: string;
  created_at: string;
  view_json: {
    filters: FilterGroup;
    visibleColumns: string[];
    columnOrder: string[];
    pinnedColumns: { left: string[]; right: string[] };
    sortColumn: string;
    sortDirection: 'ASC' | 'DESC';
    pageSize: number;
  };
}

export function useSavedViews() {
  const queryClient = useQueryClient();

  const { data: views = [], isLoading } = useQuery<SavedView[]>({
    queryKey: ['saved-views'],
    queryFn: async () => {
      const { data } = await axios.get('/api/views');
      return data;
    }
  });

  const saveView = useMutation({
    mutationFn: async (view: Omit<SavedView, 'id' | 'created_at'>) => {
      const { data } = await axios.post('/api/views', view);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-views'] });
    }
  });

  const deleteView = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`/api/views/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-views'] });
    }
  });

  return {
    views,
    isLoading,
    saveView,
    deleteView,
  };
}
