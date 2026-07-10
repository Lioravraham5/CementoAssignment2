import React from 'react';
import type { TableColumn } from '../../types/table';
import styles from './table.module.css';

interface TableHeaderProps {
  visibleColumns: TableColumn[];
}

/**
 * Renders the top header row of the table.
 * It dynamically adjusts based on the currently visible columns.
 */
export const TableHeader: React.FC<TableHeaderProps> = ({ visibleColumns }) => {
  return (
    <div className={`${styles.tableRow} ${styles.headerRow}`}>
      {visibleColumns.map((col) => (
        <div
          key={col.id}
          className={`${styles.cellWrapper} ${styles.headerCell}`}
          style={{ width: col.width, flexShrink: 0 }}
        >
          {col.title}
        </div>
      ))}
    </div>
  );
};