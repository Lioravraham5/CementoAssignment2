import React, { useMemo } from 'react';
import { FixedSizeList as List } from 'react-window';
import type { TableColumn, TableRow as TableRowType } from '../../types/table';
import { TableRow } from './TableRow';

interface VirtualizedTableBodyProps {
  data: TableRowType[];
  visibleColumns: TableColumn[];
  onCellChange: (rowId: string, columnId: string, newValue: any) => void;
  tableHeight: number;
  rowHeight: number;
}

/**
 * Context object structure passed to the react-window list items.
 */
interface ItemDataContext {
  data: TableRowType[];
  visibleColumns: TableColumn[];
  onCellChange: (rowId: string, columnId: string, newValue: any) => void;
}

/**
 * WORKAROUND: Manually defining the props for the inner row renderer
 * to bypass the buggy export from @types/react-window in strict bundler mode.
 */
interface RenderRowProps {
  index: number;
  style: React.CSSProperties;
  data: ItemDataContext;
}

/**
 * The inner row renderer required by react-window.
 * It unpacks the context data and passes it to our TableRow component.
 */
const RenderRow: React.FC<RenderRowProps> = ({ index, style, data: itemData }) => {
  const row = itemData.data[index];
  
  return (
    <TableRow
      row={row}
      visibleColumns={itemData.visibleColumns}
      onCellChange={itemData.onCellChange}
      style={style}
    />
  );
};

export const VirtualizedTableBody: React.FC<VirtualizedTableBodyProps> = ({
  data,
  visibleColumns,
  onCellChange,
  tableHeight,
  rowHeight
}) => {
  
  /**
   * BEST PRACTICE OPTIMIZATION:
   * Memoize the context object to prevent forcing the List component 
   * to re-render all visible rows completely on every slight state change.
   */
  const itemData: ItemDataContext = useMemo(() => ({
    data,
    visibleColumns,
    onCellChange
  }), [data, visibleColumns, onCellChange]);

  return (
    <List
      height={tableHeight}
      itemCount={data.length}
      itemSize={rowHeight}
      width="100%"
      itemData={itemData}
      overscanCount={5} // Renders 5 extra rows outside the viewport for smoother scrolling
    >
      {RenderRow}
    </List>
  );
};