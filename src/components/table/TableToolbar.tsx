import React from 'react';
import type { TableColumn } from '../../types/table';
import { ColumnVisibilityMenu } from './ColumnVisibilityMenu';
import styles from './toolbar.module.css';

interface TableToolbarProps {
  columns: TableColumn[];
  visibleColumnIds: Set<string>;
  onToggleColumn: (columnId: string) => void;
}

/**
 * The top toolbar of the table.
 * Houses the table title and the column visibility filter menu.
 */
export const TableToolbar: React.FC<TableToolbarProps> = ({
  columns,
  visibleColumnIds,
  onToggleColumn
}) => {
  return (
    <div className={styles.toolbar}>
      <h2 className={styles.title}>Columns Visibility Filter</h2>
      <ColumnVisibilityMenu
        columns={columns}
        visibleColumnIds={visibleColumnIds}
        onToggleColumn={onToggleColumn}
      />
    </div>
  );
};