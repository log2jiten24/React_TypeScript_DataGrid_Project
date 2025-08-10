import { ColDef, GridApi, GridReadyEvent } from 'ag-grid-community';
import { User } from './data.types';

export interface GridColumn extends ColDef {
  field?: keyof User | 'actions';
}

export interface GridState {
  rowData: User[];
  loading: boolean;
  error: string | null;
}

export interface GridActions {
  onEdit: (data: User) => void;
  onDelete: (id: string) => void;
  onAdd: (data: User) => void;
  onRefresh: () => void;
}

export interface CellRendererParams {
  value: any;
  data: User;
  node: any;
  colDef: ColDef;
  context: GridActions;
  api: GridApi;
  // Remove columnApi or update its type if needed
}