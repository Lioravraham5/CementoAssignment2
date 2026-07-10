import type { TableColumn, TableRow } from '../../types/table';

/**
 * Shared props interface for all cell components.
 * This ensures consistency across String, Number, Boolean, and Select cells.
 */
export interface CellProps {
  row: TableRow;
  column: TableColumn;
  // Callback to lift the state up to the main DataTable component when editing is done
  onCellChange: (rowId: string, columnId: string, newValue: any) => void;
}