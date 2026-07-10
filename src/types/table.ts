/**
 * Represents the allowed data types for a table column.
 * Ensures strict typing across the application.
 */
export type ColumnType = 'string' | 'number' | 'boolean' | 'selectionList';

/**
 * Schema definition for a table column.
 * This abides by the provided assignment schema, with one documented extension.
 */
export interface TableColumn {
  id: string; // id of the column. Should match the one on the data rows
  ordinalNo: number; // position of the column
  title: string; // name of the column
  type: ColumnType; // type of the data in the column
  width?: number; // defines the width of the column

  /**
   * EXTENSION JUSTIFICATION:
   * Added 'options' to support the 'selectionList' column type.
   * The assignment requires a selection list, but the original schema
   * lacks a property to pass the available dropdown options.
   * This property is optional and safely extends the schema without altering existing fields.
   */
  options?: string[];
}

/**
 * Schema definition for a single row of data.
 * Uses an index signature to allow dynamic column IDs mapping to cell values.
 */
export interface TableRow {
  id: string; // rowId
  [columnId: string]: any; // Data for the column
}

/**
 * The combined table data shape as requested in the assignment.
 */
export interface TableData {
  columns: TableColumn[];
  data: TableRow[];
}