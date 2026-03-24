import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { PaginationParams, PaginatedResponse } from '../types/api.ts';
import { Alumni } from '../types/alumni.ts';

export function useAlumniQuery(params: PaginationParams) {
  return useQuery<PaginatedResponse<Alumni>>({
    queryKey: ['alumni', params],
    queryFn: async () => {
      const { data } = await axios.post('/api/alumni', params);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
