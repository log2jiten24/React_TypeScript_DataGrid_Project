
import { GridOptions, ValueFormatterParams } from 'ag-grid-community';
import { User } from '../types/data.types';
import { formatCurrency, formatDate } from '../utils/dataHelpers';

interface CellStyleParams {
  value: any;
  data: User;
  node: any;
  colDef: any;
  context: any;
  api: any;
}

export const defaultGridOptions: GridOptions<User> = {
  animateRows: true,
  pagination: true,
  paginationPageSize: 10,
  paginationPageSizeSelector: [10, 20, 50, 100],
  rowSelection: 'single',
  suppressCellFocus: false,
  stopEditingWhenCellsLoseFocus: true,
  defaultColDef: {
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true,
  },
};

export const currencyFormatter = (params: ValueFormatterParams): string => {
  if (params.value == null) return '';
  return formatCurrency(params.value);
};

export const dateFormatter = (params: ValueFormatterParams): string => {
  if (params.value == null) return '';
  return formatDate(params.value);
};

export const statusCellStyle = (params: CellStyleParams) => {
  if (params.value === 'Active') {
    return { color: 'green', fontWeight: 'bold' };
  } else if (params.value === 'Inactive') {
    return { color: 'red', fontWeight: 'bold' };
  } else {
    return { color: 'orange', fontWeight: 'bold' };
  }
};