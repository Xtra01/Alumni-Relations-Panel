export type LogicalOperator = 'AND' | 'OR';

export type FilterOperator = 
  | 'equals' 
  | 'not_equals' 
  | 'contains' 
  | 'not_contains' 
  | 'starts_with' 
  | 'greater_than' 
  | 'less_than' 
  | 'between' 
  | 'in_set' 
  | 'not_in_set' 
  | 'is_null' 
  | 'is_not_null' 
  | 'except';

export interface FilterRule {
  id: string;           // uuid
  field: string;        // column name in DB
  operator: FilterOperator;
  value: string | number | boolean | string[] | FilterGroup | null;
}

export interface FilterGroup {
  id: string;
  logic: LogicalOperator;
  rules: (FilterRule | FilterGroup)[];
}
