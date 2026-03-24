import { useState, useEffect, useCallback } from 'react';
import { FilterGroup, FilterRule, LogicalOperator, FilterOperator } from '../types/filters.ts';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'alumni_active_filters';

const DEFAULT_FILTERS: FilterGroup = {
  id: uuidv4(),
  logic: 'AND',
  rules: [],
};

export function useFilterBuilder() {
  const [filters, setFilters] = useState<FilterGroup>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_FILTERS;
      }
    }
    return DEFAULT_FILTERS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  const updateGroup = useCallback((groupId: string, updater: (group: FilterGroup) => FilterGroup) => {
    setFilters(prev => {
      const traverse = (current: FilterGroup): FilterGroup => {
        if (current.id === groupId) {
          return updater(current);
        }
        return {
          ...current,
          rules: current.rules.map(rule => {
            if ('logic' in rule) {
              return traverse(rule as FilterGroup);
            } else {
              // Check if rule.value is a FilterGroup (for 'except' operator)
              const r = rule as FilterRule;
              if (r.operator === 'except' && r.value && typeof r.value === 'object' && 'logic' in r.value) {
                return {
                  ...r,
                  value: traverse(r.value as FilterGroup)
                };
              }
              return rule;
            }
          })
        };
      };
      return traverse(prev);
    });
  }, []);

  const addRule = useCallback((groupId: string) => {
    updateGroup(groupId, group => ({
      ...group,
      rules: [...group.rules, {
        id: uuidv4(),
        field: 'full_name',
        operator: 'contains',
        value: '',
      }]
    }));
  }, [updateGroup]);

  const addGroup = useCallback((groupId: string) => {
    updateGroup(groupId, group => ({
      ...group,
      rules: [...group.rules, {
        id: uuidv4(),
        logic: 'AND',
        rules: [],
      }]
    }));
  }, [updateGroup]);

  const removeRule = useCallback((groupId: string, ruleId: string) => {
    updateGroup(groupId, group => ({
      ...group,
      rules: group.rules.filter(r => r.id !== ruleId)
    }));
  }, [updateGroup]);

  const updateRule = useCallback((groupId: string, ruleId: string, updates: Partial<FilterRule>) => {
    updateGroup(groupId, group => ({
      ...group,
      rules: group.rules.map(r => {
        if (r.id === ruleId) {
          return { ...r, ...updates } as FilterRule;
        }
        return r;
      })
    }));
  }, [updateGroup]);

  const updateLogic = useCallback((groupId: string, logic: LogicalOperator) => {
    updateGroup(groupId, group => ({ ...group, logic }));
  }, [updateGroup]);

  const clearFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS, id: uuidv4() });
  }, []);

  return {
    filters,
    setFilters,
    addRule,
    addGroup,
    removeRule,
    updateRule,
    updateLogic,
    clearFilters,
  };
}
