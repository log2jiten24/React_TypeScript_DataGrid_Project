
import React, { useState, useEffect } from 'react';
import { User, ValidationError } from '../../types/data.types';
import { validateUser } from '../../utils/validator';

export {};

interface EditModalProps {
  isOpen: boolean;
  user: User | null;
  onSave: (user: User) => void;
  onClose: () => void;
}

export const EditModal: React.FC<EditModalProps> = ({
  isOpen,
  user,
  onSave,
  onClose,
}) => {
  const [formData, setFormData] = useState<User | null>(null);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  useEffect(() => {
    if (user) {
      setFormData({ ...user });
      setErrors([]);
    }
  }, [user]);

  if (!isOpen || !formData) return null;

  const handleChange = (field: keyof User, value: any) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
    // Clear error for this field
    setErrors(prev => prev.filter(e => e.field !== field));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    const validationErrors = validateUser(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave(formData);
    onClose();
  };

  const getFieldError = (field: keyof User): string | undefined => {
    return errors.find(e => e.field === field)?.message;
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '8px',
        minWidth: '500px',
        maxHeight: '80vh',
        overflowY: 'auto',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Edit User</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>First Name</label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('firstName') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            />
            {getFieldError('firstName') && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {getFieldError('firstName')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Last Name</label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('lastName') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            />
            {getFieldError('lastName') && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {getFieldError('lastName')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('email') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            />
            {getFieldError('email') && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {getFieldError('email')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Age</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleChange('age', parseInt(e.target.value))}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('age') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            />
            {getFieldError('age') && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {getFieldError('age')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Department</label>
            <select
              value={formData.department}
              onChange={(e) => handleChange('department', e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('department') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            >
              <option value="Engineering">Engineering</option>
              <option value="Sales">Sales</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Salary</label>
            <input
              type="number"
              value={formData.salary}
              onChange={(e) => handleChange('salary', parseFloat(e.target.value))}
              style={{
                width: '100%',
                padding: '8px',
                border: `1px solid ${getFieldError('salary') ? 'red' : '#ccc'}`,
                borderRadius: '4px',
              }}
            />
            {getFieldError('salary') && (
              <span style={{ color: 'red', fontSize: '12px' }}>
                {getFieldError('salary')}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px' }}>Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value as User['status'])}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f0f0f0',
                border: '1px solid #ccc',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '8px 16px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};