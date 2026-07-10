import React, { useState } from 'react';
import type { TableColumn } from '../../types/table';
import styles from './toolbar.module.css';

interface ColumnVisibilityMenuProps {
  columns: TableColumn[];
  visibleColumnIds: Set<string>;
  onToggleColumn: (columnId: string) => void;
}

/**
 * Renders a dropdown menu allowing users to toggle the visibility of specific columns.
 */
export const ColumnVisibilityMenu: React.FC<ColumnVisibilityMenuProps> = ({
  columns,
  visibleColumnIds,
  onToggleColumn
}) => {
  // Local state to manage whether the dropdown is open or closed
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.menuContainer}>
      <button
        className={styles.toggleButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        Columns Visibility
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          {columns.map((col) => (
            <label key={col.id} className={styles.menuItem}>
              <input
                type="checkbox"
                // The checkbox is checked if the column's ID exists in the visible set
                checked={visibleColumnIds.has(col.id)}
                onChange={() => onToggleColumn(col.id)}
              />
              {col.title}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};