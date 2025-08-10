
import { User, UserFormData } from '../types/data.types';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createUser = (data: UserFormData): User => {
  return {
    ...data,
    id: generateId(),
    joinDate: new Date().toISOString().split('T')[0],
  };
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

// Mock data generator
export const generateMockData = (count: number = 10): User[] => {
  const departments = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance'];
  const statuses: Array<'Active' | 'Inactive' | 'Pending'> = ['Active', 'Inactive', 'Pending'];
  const firstNames = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Emma', 'Oliver', 'Sophia'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller'];

  return Array.from({ length: count }, (_, index) => ({
    id: generateId(),
    firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
    lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
    email: `user${index + 1}@example.com`,
    age: Math.floor(Math.random() * 40) + 20,
    department: departments[Math.floor(Math.random() * departments.length)],
    salary: Math.floor(Math.random() * 100000) + 30000,
    joinDate: new Date(2020 + Math.floor(Math.random() * 4), 
                       Math.floor(Math.random() * 12), 
                       Math.floor(Math.random() * 28) + 1)
                       .toISOString().split('T')[0],
    status: statuses[Math.floor(Math.random() * statuses.length)],
  }));
};