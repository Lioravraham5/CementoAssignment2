import React, { useState, useEffect } from 'react';
import type { CellProps } from './types';
import styles from './cells.module.css';

const StringCellComponent: React.FC<CellProps> = ({ row, column, onCellChange }) => {
  // Local state ensures the input updates instantly as the user types
  const initialValue = (row[column.id] as string) || '';
  const [localValue, setLocalValue] = useState<string>(initialValue);

  // Sync local state if the parent row data changes externally
  useEffect(() => {
    setLocalValue((row[column.id] as string) || '');
  }, [row[column.id]]);

  // Update local state smoothly without triggering a global table re-render
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  // Only dispatch the state lifting when the user leaves the cell
  const handleBlur = () => {
    if (localValue !== row[column.id]) {
      onCellChange(row.id, column.id, localValue);
    }
  };

  return (
    <div className={styles.cellContainer} style={{ width: column.width }}>
      <input
        type="text"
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
export const StringCell = React.memo(StringCellComponent, (prevProps, nextProps) => {
  return (
    prevProps.row[prevProps.column.id] === nextProps.row[nextProps.column.id] &&
    prevProps.column.width === nextProps.column.width
  );
});