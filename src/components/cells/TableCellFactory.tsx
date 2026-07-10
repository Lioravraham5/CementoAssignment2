import React from 'react';
import type { CellProps } from './types';
import { StringCell } from './StringCell';
import { NumberCell } from './NumberCell';
import { BooleanCell } from './BooleanCell';
import { SelectCell } from './SelectCell';

/**
 * Factory component that acts as a router.
 * It reads the column 'type' and returns the appropriate cell editor component.
 * This keeps the TableRow component clean and strictly closed to modification (Open/Closed Principle).
 */
export const TableCellFactory: React.FC<CellProps> = (props) => {
  switch (props.column.type) {
    case 'string':
      return <StringCell {...props} />;
    case 'number':
      return <NumberCell {...props} />;
    case 'boolean':
      return <BooleanCell {...props} />;
    case 'selectionList':
      return <SelectCell {...props} />;
    default:
      // Fallback to a plain text cell if an unknown type is provided
      return <StringCell {...props} />;
  }
};