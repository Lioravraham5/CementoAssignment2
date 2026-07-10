import React from 'react';
import type { TableColumn, TableRow as TableRowType } from '../../types/table';
import { TableCellFactory } from '../cells/TableCellFactory';
import styles from './table.module.css';

/**
 * Props definition for the TableRow component.
 * Includes the inline 'style' prop injected by react-window for absolute positioning.
 */
export interface TableRowProps {
  row: TableRowType;
  visibleColumns: TableColumn[];
  onCellChange: (rowId: string, columnId: string, newValue: any) => void;
  style: React.CSSProperties; 
}

const TableRowComponent: React.FC<TableRowProps> = ({ row, visibleColumns, onCellChange, style }) => {
  return (
    <div className={styles.tableRow} style={style}>
      {visibleColumns.map((column) => (
        <div 
          key={column.id} 
          className={styles.cellWrapper}
          style={{ width: column.width, flexShrink: 0 }}
        >
          <TableCellFactory
            row={row}
            column={column}
            onCellChange={onCellChange}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * BEST PRACTICE OPTIMIZATION:
 * Memoize the row to prevent re-rendering during scrolling if the row data 
 * and visible columns haven't changed.
 */
export const TableRow = React.memo(TableRowComponent, (prevProps, nextProps) => {
  return (
    prevProps.row === nextProps.row &&
    prevProps.visibleColumns === nextProps.visibleColumns &&
    // The style object changes on every render by react-window, 
    // but we only care if the vertical position (top) changed.
    prevProps.style.top === nextProps.style.top
  );
});