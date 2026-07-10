import React, { useState, useEffect } from 'react';
import type { CellProps } from './types';
import styles from './cells.module.css';

const NumberCellComponent: React.FC<CellProps> = ({ row, column, onCellChange }) => {
  const initialValue = row[column.id] as number;
  
  // Keep local value as a string to allow intermediate empty states (e.g., clearing the input)
  const [localValue, setLocalValue] = useState<string>(
    initialValue !== undefined && initialValue !== null ? String(initialValue) : ''
  );

  // Sync local state if the parent row data changes externally
  useEffect(() => {
    const newValue = row[column.id];
    setLocalValue(newValue !== undefined && newValue !== null ? String(newValue) : '');
  }, [row[column.id]]);

  // Update local state smoothly without triggering a global table re-render
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  // Only dispatch the state lifting when the user leaves the cell
  const handleBlur = () => {
    const numericValue = Number(localValue);
    
    // Validate the number and check if it actually changed before lifting state
    if (!isNaN(numericValue) && numericValue !== row[column.id]) {
      onCellChange(row.id, column.id, numericValue);
    }
  };

  return (
    <div className={styles.cellContainer} style={{ width: column.width }}>
      <input
        type="number"
        className={styles.baseInput}
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    </div>
  );
};

/**
 * BEST PRACTICE OPTIMIZATION:
 * A custom comparison function for React.memo.
 * It prevents this specific cell from re-rendering if another cell in the SAME row is edited.
 */
export const NumberCell = React.memo(NumberCellComponent, (prevProps, nextProps) => {
  return (
    prevProps.row[prevProps.column.id] === nextProps.row[nextProps.column.id] &&
    prevProps.column.width === nextProps.column.width
  );
});