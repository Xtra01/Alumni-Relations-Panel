export type ColumnGroup = 
  | 'PERSONAL' 
  | 'ACADEMIC' 
  | 'CAREER' 
  | 'CONTACT' 
  | 'DONATION' 
  | 'ENGAGEMENT';

export type DataType = 'TEXT' | 'INTEGER' | 'REAL' | 'DATE' | 'BOOLEAN';

export interface ColumnMeta {
  column_name: string;
  display_label: string;
  group: ColumnGroup;
  data_type: DataType;
  is_filterable: boolean;
  is_exportable: boolean;
}
