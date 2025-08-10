
import { ValidationError, UserFormData } from '../types/data.types';

export {};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateUser = (data: Partial<UserFormData>): ValidationError[] => {
  const errors: ValidationError[] = [];

  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push({ field: 'firstName', message: 'First name must be at least 2 characters' });
  }

  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.push({ field: 'lastName', message: 'Last name must be at least 2 characters' });
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.push({ field: 'email', message: 'Invalid email address' });
  }

  if (!data.age || data.age < 18 || data.age > 100) {
    errors.push({ field: 'age', message: 'Age must be between 18 and 100' });
  }

  if (!data.salary || data.salary < 0) {
    errors.push({ field: 'salary', message: 'Salary must be a positive number' });
  }

  if (!data.department || data.department.trim().length === 0) {
    errors.push({ field: 'department', message: 'Department is required' });
  }

  return errors;
};