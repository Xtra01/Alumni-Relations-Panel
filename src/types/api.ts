export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  queryTimeMs: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortColumn: string;
  sortDirection: 'ASC' | 'DESC';
  columns: string[];
  filters: any; // FilterGroup
}

export interface ApiError {
  message: string;
  code?: string;
}
