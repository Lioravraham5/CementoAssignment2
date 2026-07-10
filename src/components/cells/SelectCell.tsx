import React from 'react';
import type { CellProps } from './types';
import styles from './cells.module.css';

const SelectCellComponent: React.FC<CellProps> = ({ row, column, onCellChange }) => {
  const currentValue = (row[column.id] as string) || '';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    // Dispatch the new selection immediately
    onCellChange(row.id, column.id, e.target.value);
  };

  return (
    <div className={styles.cellContainer} style={{ width: column.width }}>
      <select
        className={styles.baseInput}
        value={currentValue}
        onChange={handleChange}
      >
        <option value="" disabled>Select...</option>
        {/* Safely map over the options array defined in the column schema */}
        {column.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export const SelectCell = React.memo(SelectCellComponent, (prevProps, nextProps) => {
  return (
    prevProps.row[prevProps.column.id] === nextProps.row[nextProps.column.id] &&
    prevProps.column.width === nextProps.column.width
  );
});