## Overview
This project is a high-performance, dynamic data table built as part of a front-end engineering assignment. It is designed to handle large datasets (10,000 mock rows) efficiently using DOM virtualization. The table supports dynamic column rendering, inline cell editing, and column visibility toggling, all wrapped in a clean, custom UI.

## Key Features
* **DOM Virtualization:** Utilizes `react-window` to render only the visible rows in the viewport, ensuring smooth scrolling and optimal performance even with massive datasets.
* **Optimized Inline Editing:** Cells manage their own local state for immediate UI feedback during typing. State is only lifted to the main table container `onBlur`, drastically minimizing global re-renders.
* **Factory Pattern Architecture:** Uses a `TableCellFactory` to dynamically render the correct input component (`string`, `number`, `boolean`, and `selectionList`) based on the column's type schema.
* **Column Visibility Toggle:** A built-in toolbar allows users to dynamically hide or show specific columns.
* **Strict Memoization:** Extensive and precise use of `React.memo` (with custom comparison functions), `useMemo`, and `useCallback` to prevent unnecessary component re-renders.
* **Custom UI (No UI Libraries):** All styling is custom-built from scratch using **CSS Modules** to demonstrate component isolation and core CSS layout skills (Flexbox), abiding by the constraint to not use off-the-shelf table libraries.

## Tech Stack
* React 19
* TypeScript (Strict Mode)
* CSS Modules
* `react-window` (For virtualization)
* `@faker-js/faker` (For generating 10,000 realistic mock rows)

## Setup and Installation
1. Install dependencies:
```
npm install --legacy-peer-deps
```
> **Note:** The `--legacy-peer-deps` flag is used because `react-window`'s peer dependencies have not yet been updated for React 19's strict resolution.

2. Run the development server:
```
npm run dev
```

## Schema Modifications & Justification
Per the assignment instructions, the following modification was made to the provided TableColumn schema:
* **Added** `options?: string[]` - The assignment requires implementing a `selectionList` column type. However, the original schema lacked a property to pass the available dropdown options to the cell editor. This optional property was added to safely extend the schema and provide the data without altering or removing any existing fields.
   
