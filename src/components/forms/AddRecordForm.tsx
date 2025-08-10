import React, { useState } from 'react';
import { UserFormData } from '../../types/data.types';


interface AddRecordFormProps {
  onAdd: (data: UserFormData) => void;
  onCancel: () => void;
}

interface FieldError {
  field: keyof UserFormData;
  message: string;
}

export const AddRecordForm: React.FC<AddRecordFormProps> = ({ onAdd, onCancel }) => {
  const [formData, setFormData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    email: '',
    age: 25,
    department: 'Engineering',
    salary: 50000,
    joinDate: new Date().toISOString().split('T')[0],
    status: 'Active',
  });
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      onAdd(formData);
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        age: 25,
        department: 'Engineering',
        salary: 50000,
        joinDate: new Date().toISOString().split('T')[0],
        status: 'Active',
      });
      setErrors([]);
    } catch (error) {
      console.error('Error adding record:', error);
    } finally {
      setIsSubmitting(false);
    }
  };


  const getFieldError = (field: keyof UserFormData): string | undefined => {
    return errors.find(e => e.field === field)?.message;
  };

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '8px',
      marginBottom: '20px',
    }}>
      <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Add New User</h3>
      {/* ...existing form fields... */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <button type="button" onClick={onCancel} disabled={isSubmitting} style={{ background: '#ccc' }}>
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} style={{ background: '#1976d2', color: '#fff' }}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </button>
      </div>
    </form>
  );
}
