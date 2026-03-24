import React from 'react';
import { FilterGroup, FilterRule, LogicalOperator, FilterOperator } from '../../types/filters.ts';
import { ColumnMeta } from '../../types/columns.ts';
import { Plus, X, ChevronDown, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils.ts';

interface FilterBuilderProps {
  filters: FilterGroup;
  columns: ColumnMeta[];
  onAddRule: (groupId: string) => void;
  onAddGroup: (groupId: string) => void;
  onRemoveRule: (groupId: string, ruleId: string) => void;
  onUpdateRule: (groupId: string, ruleId: string, updates: Partial<FilterRule>) => void;
  onUpdateLogic: (groupId: string, logic: LogicalOperator) => void;
  onClear: () => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({
  filters,
  columns,
  onAddRule,
  onAddGroup,
  onRemoveRule,
  onUpdateRule,
  onUpdateLogic,
  onClear,
}) => {
  return (
    <div className="flex flex-col h-full bg-[#1A1D27] text-[#F0F2F5]">
      <div className="p-4 border-b border-[#2A2D3A] flex items-center justify-between">
        <h3 className="font-semibold text-[15px]">Gelişmiş Filtreleyici</h3>
        <button
          onClick={onClear}
          className="text-[12px] text-[#F87171] hover:underline"
        >
          Tümünü Temizle
        </button>
      </div>
      
      <div className="flex-1 overflow-auto p-4">
        <FilterGroupNode
          group={filters}
          columns={columns}
          onAddRule={onAddRule}
          onAddGroup={onAddGroup}
          onRemoveRule={onRemoveRule}
          onUpdateRule={onUpdateRule}
          onUpdateLogic={onUpdateLogic}
          isRoot
        />
      </div>
    </div>
  );
};

interface FilterGroupNodeProps {
  group: FilterGroup;
  columns: ColumnMeta[];
  onAddRule: (groupId: string) => void;
  onAddGroup: (groupId: string) => void;
  onRemoveRule: (groupId: string, ruleId: string) => void;
  onUpdateRule: (groupId: string, ruleId: string, updates: Partial<FilterRule>) => void;
  onUpdateLogic: (groupId: string, logic: LogicalOperator) => void;
  isRoot?: boolean;
}

const FilterGroupNode: React.FC<FilterGroupNodeProps> = ({
  group,
  columns,
  onAddRule,
  onAddGroup,
  onRemoveRule,
  onUpdateRule,
  onUpdateLogic,
  isRoot,
}) => {
  return (
    <div className={cn(
      "relative pl-6 py-2 border-l border-[#2A2D3A]",
      !isRoot && "mt-4"
    )}>
      {/* Logic Toggle */}
      <div className="absolute -left-[1px] top-0 bottom-0 w-[1px] bg-[#2A2D3A]" />
      <div className="flex items-center gap-2 mb-4">
        <div className="flex bg-[#0F1117] p-0.5 rounded-md border border-[#2A2D3A]">
          {(['AND', 'OR'] as LogicalOperator[]).map((l) => (
            <button
              key={l}
              onClick={() => onUpdateLogic(group.id, l)}
              className={cn(
                "px-2 py-1 text-[11px] font-bold rounded transition-colors",
                group.logic === l ? "bg-[#5B6EF5] text-white" : "text-[#8B8FA8] hover:text-[#F0F2F5]"
              )}
            >
              {l === 'AND' ? 'VE' : 'VEYA'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {group.rules.map((rule) => (
          'logic' in rule ? (
            <FilterGroupNode
              key={rule.id}
              group={rule as FilterGroup}
              columns={columns}
              onAddRule={onAddRule}
              onAddGroup={onAddGroup}
              onRemoveRule={onRemoveRule}
              onUpdateRule={onUpdateRule}
              onUpdateLogic={onUpdateLogic}
            />
          ) : (
            <FilterRuleNode
              key={rule.id}
              groupId={group.id}
              rule={rule as FilterRule}
              columns={columns}
              onRemove={() => onRemoveRule(group.id, rule.id)}
              onUpdate={(updates) => onUpdateRule(group.id, rule.id, updates)}
              onAddRule={onAddRule}
              onAddGroup={onAddGroup}
              onRemoveRule={onRemoveRule}
              onUpdateRule={onUpdateRule}
              onUpdateLogic={onUpdateLogic}
            />
          )
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={() => onAddRule(group.id)}
          className="flex items-center gap-1.5 px-2 py-1.5 text-[12px] text-[#8B8FA8] hover:text-[#F0F2F5] hover:bg-[#2A2D3A] rounded transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Kural Ekle
        </button>
        <button
          onClick={() => onAddGroup(group.id)}
          className="flex items-center gap-1.5 px-2 py-1.5 text-[12px] text-[#8B8FA8] hover:text-[#F0F2F5] hover:bg-[#2A2D3A] rounded transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          Grup Ekle
        </button>
      </div>
    </div>
  );
};

interface FilterRuleNodeProps {
  groupId: string;
  rule: FilterRule;
  columns: ColumnMeta[];
  onRemove: () => void;
  onUpdate: (updates: Partial<FilterRule>) => void;
  // Props needed for recursive FilterGroupNode
  onAddRule: (groupId: string) => void;
  onAddGroup: (groupId: string) => void;
  onRemoveRule: (groupId: string, ruleId: string) => void;
  onUpdateRule: (groupId: string, ruleId: string, updates: Partial<FilterRule>) => void;
  onUpdateLogic: (groupId: string, logic: LogicalOperator) => void;
}

const FilterRuleNode: React.FC<FilterRuleNodeProps> = ({
  groupId,
  rule,
  columns,
  onRemove,
  onUpdate,
  onAddRule,
  onAddGroup,
  onRemoveRule,
  onUpdateRule,
  onUpdateLogic,
}) => {
  const selectedColumn = columns.find(c => c.column_name === rule.field);

  const renderValueInput = () => {
    if (rule.operator === 'is_null' || rule.operator === 'is_not_null') return null;

    if (rule.operator === 'between') {
      const [v1, v2] = (rule.value as string || '').split(',');
      return (
        <div className="flex items-center gap-1 flex-1">
          <input
            type={selectedColumn?.data_type === 'INTEGER' || selectedColumn?.data_type === 'REAL' ? 'number' : 'text'}
            value={v1 || ''}
            onChange={(e) => onUpdate({ value: `${e.target.value},${v2 || ''}` })}
            placeholder="Min..."
            className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] w-full"
          />
          <span className="text-[#8B8FA8]">-</span>
          <input
            type={selectedColumn?.data_type === 'INTEGER' || selectedColumn?.data_type === 'REAL' ? 'number' : 'text'}
            value={v2 || ''}
            onChange={(e) => onUpdate({ value: `${v1 || ''},${e.target.value}` })}
            placeholder="Max..."
            className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] w-full"
          />
        </div>
      );
    }

    if (rule.operator === 'in_set' || rule.operator === 'not_in_set') {
      return (
        <input
          type="text"
          value={rule.value as string || ''}
          onChange={(e) => onUpdate({ value: e.target.value })}
          placeholder="Virgülle ayırın (örn: 2020,2021)..."
          className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] flex-1"
        />
      );
    }

    if (rule.operator === 'except') {
      return (
        <div className="flex-1 bg-[#0F1117]/50 rounded border border-dashed border-[#2A2D3A] p-2 mt-2">
           <div className="flex items-center justify-between mb-2">
             <span className="text-[11px] text-[#8B8FA8] font-bold uppercase">Hariç Tutulacak Grup</span>
             {!rule.value || typeof rule.value === 'string' ? (
               <button 
                 onClick={() => {
                   const newGroup: FilterGroup = { id: crypto.randomUUID(), logic: 'AND', rules: [] };
                   onUpdate({ value: newGroup });
                 }}
                 className="text-[10px] text-[#5B6EF5] hover:underline"
               >
                 Grup Oluştur
               </button>
             ) : (
               <button 
                 onClick={() => onUpdate({ value: '' })}
                 className="text-[10px] text-[#F87171] hover:underline"
               >
                 Grubu Temizle
               </button>
             )}
           </div>
           {rule.value && typeof rule.value === 'object' && 'logic' in rule.value ? (
             <div className="pl-2 border-l border-[#2A2D3A]">
               <FilterGroupNode
                 group={rule.value as FilterGroup}
                 columns={columns}
                 onAddRule={onAddRule}
                 onAddGroup={onAddGroup}
                 onRemoveRule={onRemoveRule}
                 onUpdateRule={onUpdateRule}
                 onUpdateLogic={onUpdateLogic}
               />
             </div>
           ) : (
             <span className="text-[11px] text-[#8B8FA8] italic">Henüz grup tanımlanmadı.</span>
           )}
        </div>
      );
    }

    return (
      <input
        type={selectedColumn?.data_type === 'INTEGER' || selectedColumn?.data_type === 'REAL' ? 'number' : 'text'}
        value={rule.value as string || ''}
        onChange={(e) => onUpdate({ value: e.target.value })}
        placeholder="Değer..."
        className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] flex-1"
      />
    );
  };

  return (
    <div className={cn(
      "flex flex-wrap items-center gap-2 group p-2 rounded hover:bg-[#2A2D3A]/20 transition-colors",
      rule.operator === 'except' && "items-start"
    )}>
      <select
        value={rule.field}
        onChange={(e) => onUpdate({ field: e.target.value })}
        className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] min-w-[140px]"
      >
        {columns.map(col => (
          <option key={col.column_name} value={col.column_name}>
            {col.display_label}
          </option>
        ))}
      </select>

      <select
        value={rule.operator}
        onChange={(e) => onUpdate({ operator: e.target.value as FilterOperator })}
        className="bg-[#0F1117] border border-[#2A2D3A] rounded h-8 px-2 text-[12px] focus:outline-none focus:border-[#5B6EF5] min-w-[120px]"
      >
        <option value="equals">Eşittir</option>
        <option value="not_equals">Eşit Değildir</option>
        <option value="contains">İçerir</option>
        <option value="not_contains">İçermez</option>
        <option value="starts_with">İle Başlar</option>
        <option value="greater_than">Büyüktür</option>
        <option value="less_than">Küçüktür</option>
        <option value="between">Arasında</option>
        <option value="in_set">Kümede Var</option>
        <option value="not_in_set">Kümede Yok</option>
        <option value="is_null">Boş</option>
        <option value="is_not_null">Dolu</option>
        <option value="except">Hariç</option>
      </select>

      {renderValueInput()}

      <button
        onClick={onRemove}
        className="p-1.5 text-[#8B8FA8] hover:text-[#F87171] hover:bg-[#F87171]/10 rounded opacity-0 group-hover:opacity-100 transition-all"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
};
