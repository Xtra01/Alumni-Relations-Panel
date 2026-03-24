import { FilterGroup, FilterRule, FilterOperator } from '../../types/filters.ts';

export class QueryBuilder {
  private params: any[] = [];

  public build(filters: FilterGroup): { sql: string; params: any[] } {
    this.params = [];
    const whereClause = this.processGroup(filters);
    return {
      sql: whereClause ? `WHERE ${whereClause}` : '',
      params: this.params,
    };
  }

  private processGroup(group: FilterGroup): string {
    if (!group.rules || group.rules.length === 0) return '';

    const parts = group.rules.map((rule) => {
      if ('logic' in rule) {
        const subGroupSql = this.processGroup(rule as FilterGroup);
        return subGroupSql ? `(${subGroupSql})` : '';
      } else {
        return this.processRule(rule as FilterRule);
      }
    }).filter(Boolean);

    if (parts.length === 0) return '';
    return parts.join(` ${group.logic} `);
  }

  private processRule(rule: FilterRule): string {
    const { field, operator, value } = rule;

    switch (operator) {
      case 'equals':
        if (value === '' || value === null) return '';
        this.params.push(value);
        return `${field} = ?`;
      case 'not_equals':
        if (value === '' || value === null) return '';
        this.params.push(value);
        return `${field} != ?`;
      case 'contains':
        if (!value) return '';
        this.params.push(`%${value}%`);
        return `${field} LIKE ?`;
      case 'not_contains':
        if (!value) return '';
        this.params.push(`%${value}%`);
        return `${field} NOT LIKE ?`;
      case 'starts_with':
        if (!value) return '';
        this.params.push(`${value}%`);
        return `${field} LIKE ?`;
      case 'greater_than':
        if (value === '' || value === null) return '';
        this.params.push(value);
        return `${field} > ?`;
      case 'less_than':
        if (value === '' || value === null) return '';
        this.params.push(value);
        return `${field} < ?`;
      case 'between':
        const betweenValues = Array.isArray(value) ? value : (typeof value === 'string' ? value.split(',') : []);
        if (betweenValues.length === 2 && betweenValues[0] !== '' && betweenValues[1] !== '') {
          this.params.push(betweenValues[0], betweenValues[1]);
          return `${field} BETWEEN ? AND ?`;
        }
        return '';
      case 'in_set':
        const inSetValues = Array.isArray(value) ? value : (typeof value === 'string' ? value.split(',').map(v => v.trim()).filter(Boolean) : []);
        if (inSetValues.length > 0) {
          const placeholders = inSetValues.map(() => '?').join(', ');
          this.params.push(...inSetValues);
          return `${field} IN (${placeholders})`;
        }
        return '';
      case 'not_in_set':
        const notInSetValues = Array.isArray(value) ? value : (typeof value === 'string' ? value.split(',').map(v => v.trim()).filter(Boolean) : []);
        if (notInSetValues.length > 0) {
          const placeholders = notInSetValues.map(() => '?').join(', ');
          this.params.push(...notInSetValues);
          return `${field} NOT IN (${placeholders})`;
        }
        return '';
      case 'is_null':
        return `${field} IS NULL`;
      case 'is_not_null':
        return `${field} IS NOT NULL`;
      case 'except':
        if (typeof value === 'object' && value !== null && 'logic' in value) {
          const subQueryBuilder = new QueryBuilder();
          const { sql: subSql, params: subParams } = subQueryBuilder.build(value as FilterGroup);
          if (!subSql) return ''; // If sub-filter is empty, don't exclude anyone
          this.params.push(...subParams);
          return `id NOT IN (SELECT id FROM alumni ${subSql})`;
        }
        return '';
      default:
        return '';
    }
  }
}
