import React from 'react';
import type { CellProps } from './types';
import styles from './cells.module.css';

const BooleanCellComponent: React.FC<CellProps> = ({ row, column, onCellChange }) => {
  // Ensure the value is strictly a boolean
  const isChecked = Boolean(row[column.id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Dispatch the change immediately upon toggle 
    onCellChange(row.id, column.id, e.target.checked);
  };

  return (
    <div className={styles.cellContainer} style={{ width: column.width }}>
      <input
        type="checkbox"
        className={styles.checkboxInput}
        checked={isChecked}
        onChange={handleChange}
      />
    </div>
  );
};

// Prevent re-rendering if this specific cell's data hasn't changed
export const BooleanCell = React.memo(BooleanCellComponent, (prevProps, nextProps) => {
  return (
    prevProps.row[prevProps.column.id] === nextProps.row[nextProps.column.id] &&
    prevProps.column.width === nextProps.column.width
  );
});