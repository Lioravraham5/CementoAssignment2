import React, { useState, useCallback, useMemo } from 'react';
import type { TableData, TableRow } from '../../types/table';
import { TableToolbar } from './TableToolbar';
import { TableHeader } from './TableHeader';
import { VirtualizedTableBody } from './VirtualizedTableBody';
import styles from './table.module.css';

interface DataTableProps {
  initialData: TableData;
}

/**
 * The main smart container for the Data Table.
 * Manages the core state for both the data mutations and UI view preferences.
 */
export const DataTable: React.FC<DataTableProps> = ({ initialData }) => {
  // 1. Core Data State
  const [data, setData] = useState<TableRow[]>(initialData.data);

  // 2. Visibility State: Initialize all columns as visible by default
  const [visibleColumnIds, setVisibleColumnIds] = useState<Set<string>>(() => {
    return new Set(initialData.columns.map((col) => col.id));
  });

  /**
   * BEST PRACTICE OPTIMIZATION:
   * Wrapped in useCallback so the reference doesn't change on every render.
   * If this wasn't memoized, it would break the React.memo inside VirtualizedTableBody
   * and cause thousands of cells to re-render on a single keystroke.
   */
  const handleCellChange = useCallback((rowId: string, columnId: string, newValue: any) => {
    setData((prevData) =>
      prevData.map((row) => {
        if (row.id === rowId) {
          // Return a new row object with the updated field to ensure immutability
          return { ...row, [columnId]: newValue };
        }
        return row;
      })
    );
  }, []);

  /**
   * Toggles the visibility state of a specific column.
   */
  const handleToggleColumn = useCallback((columnId: string) => {
    setVisibleColumnIds((prevVisibleIds) => {
      const newVisibleIds = new Set(prevVisibleIds);
      if (newVisibleIds.has(columnId)) {
        newVisibleIds.delete(columnId);
      } else {
        newVisibleIds.add(columnId);
      }
      return newVisibleIds;
    });
  }, []);

  // 3. Derived State: Calculate which columns should actually be passed down to the renderers
  const visibleColumns = useMemo(() => {
    return initialData.columns.filter((col) => visibleColumnIds.has(col.id));
  }, [initialData.columns, visibleColumnIds]);

  return (
    <div className={styles.tableContainer}>
      {/* Top Toolbar (Title & Filter Menu) */}
      <TableToolbar
        columns={initialData.columns}
        visibleColumnIds={visibleColumnIds}
        onToggleColumn={handleToggleColumn}
      />
      
      {/* Scrollable Table Area */}
      <div className={styles.tableInnerContainer}>
        <TableHeader visibleColumns={visibleColumns} />
        
        <VirtualizedTableBody
          data={data}
          visibleColumns={visibleColumns}
          onCellChange={handleCellChange}
          tableHeight={600} // Defines the visible viewport height for the virtualized list
          rowHeight={40}    // Defines the exact height of each row for the virtualized math
        />
      </div>
    </div>
  );
};