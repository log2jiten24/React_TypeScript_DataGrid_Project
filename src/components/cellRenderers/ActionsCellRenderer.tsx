
import React from 'react';
import { CellRendererParams } from '../../types/grid.types';

export {};

interface ActionsCellRendererProps extends CellRendererParams {
  onEdit: () => void;
  onDelete: () => void;
}

export const ActionsCellRenderer: React.FC<ActionsCellRendererProps> = ({ 
  data, 
  context 
}) => {
  const handleEdit = () => {
    if (context && context.onEdit) {
      context.onEdit(data);
    }
  };

  const handleDelete = () => {
    if (context && context.onDelete) {
      context.onDelete(data.id);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '8px', padding: '4px' }}>
      <button
        onClick={handleEdit}
        style={{
          padding: '4px 12px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px',
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4CAF50'}
      >
        Edit
      </button>
      <button
        onClick={handleDelete}
        style={{
          padding: '4px 12px',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '12px',
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#da190b'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
      >
        Delete
      </button>
    </div>
  );
};