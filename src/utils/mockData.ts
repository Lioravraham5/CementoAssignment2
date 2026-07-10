import { faker } from '@faker-js/faker';
import type { TableColumn, TableRow } from '../types/table';

/**
 * Pre-defined columns meeting the assignment requirements.
 * Ensures at least one column of each type: string, number, boolean, selection list.
 */
export const mockColumns: TableColumn[] = [
  { id: 'firstName', ordinalNo: 1, title: 'First Name', type: 'string', width: 150 },
  { id: 'age', ordinalNo: 2, title: 'Age', type: 'number', width: 100 },
  { id: 'isActive', ordinalNo: 3, title: 'Active', type: 'boolean', width: 120 },
  {
    id: 'department',
    ordinalNo: 4,
    title: 'Department',
    type: 'selectionList',
    // These are the options that will be passed down to our SelectEditorCell
    options: ['HR', 'R&D', 'Sales', 'Marketing', 'Management'],
    width: 200
  }
];

/**
 * Generates a specified number of mock rows for the table.
 * * @param rowCount - The number of rows to generate (e.g., 10000 for large data set testing).
 * @returns An array of TableRow objects populated with fake data.
 */
export const generateMockData = (rowCount: number): TableRow[] => {
  // Using Array.from is a cleaner and more performant way to generate an array of N items
  return Array.from({ length: rowCount }, () => ({
    id: faker.string.uuid(), // Unique identifier for the row
    firstName: faker.person.firstName(), // Generates a random string
    age: faker.number.int({ min: 18, max: 70 }), // Generates a random number
    isActive: faker.datatype.boolean(), // Generates a boolean
    // Selects a random element from our predefined department options
    department: faker.helpers.arrayElement(['HR', 'R&D', 'Sales', 'Marketing', 'Management'])
  }));
};