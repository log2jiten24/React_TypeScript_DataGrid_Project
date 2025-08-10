import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { defaultGridOptions, currencyFormatter, dateFormatter, statusCellStyle } from '../utils/gridConfig';
import { useGridData } from '../hooks/useGridData';
import { GridColumn } from '../types/grid.types';
import { User } from '../types/data.types';

// Module registration is not required for ag-grid-community in recent versions.

const columnDefs: GridColumn[] = [
  { headerName: 'First Name', field: 'firstName', filter: true },
  { headerName: 'Last Name', field: 'lastName', filter: true },
  { headerName: 'Email', field: 'email', filter: true },
  { headerName: 'Age', field: 'age', filter: 'agNumberColumnFilter' },
  { headerName: 'Department', field: 'department' },
  { headerName: 'Salary', field: 'salary', valueFormatter: currencyFormatter },
  { headerName: 'Join Date', field: 'joinDate', valueFormatter: dateFormatter },
  { headerName: 'Status', field: 'status', cellStyle: statusCellStyle },
];

const UserGrid: React.FC = () => {
  const { rowData, loading, error } = useGridData();

  return (
    <div className="ag-theme-alpine" style={{ height: 500, width: '100%' }}>
      <AgGridReact<any>
        rowData={rowData}
        columnDefs={columnDefs}
        gridOptions={defaultGridOptions}
        animateRows={true}
        pagination={true}
      />
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
}
export default UserGrid;
