export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  department: string;
  salary: number;
  joinDate: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

export interface ValidationError {
  field: keyof User;
  message: string;
}

export type UserFormData = Omit<User, 'id'>;

export interface CrudOperation<T> {
  create: (data: T) => Promise<T>;
  update: (id: string, data: Partial<T>) => Promise<T>;
  delete: (id: string) => Promise<boolean>;
  getAll: () => Promise<T[]>;
  getById: (id: string) => Promise<T | null>;
}