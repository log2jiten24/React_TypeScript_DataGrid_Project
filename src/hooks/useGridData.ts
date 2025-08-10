
import { useState, useCallback, useEffect } from 'react';
import { User, UserFormData } from '../types/data.types';
import { GridState } from '../types/grid.types';
import { createUser, generateMockData } from '../utils/dataHelpers';
import { validateUser } from '../utils/validator';

const STORAGE_KEY = 'ag-grid-users';

export const useGridData = () => {
  const [state, setState] = useState<GridState>({
    rowData: [],
    loading: false,
    error: null,
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = () => {
      setState(prev => ({ ...prev, loading: true }));
      try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setState({ rowData: parsedData, loading: false, error: null });
        } else {
          // Initialize with mock data if no stored data
          const mockData = generateMockData(15);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(mockData));
          setState({ rowData: mockData, loading: false, error: null });
        }
      } catch (error) {
        setState(prev => ({ 
          ...prev, 
          loading: false, 
          error: 'Failed to load data' 
        }));
      }
    };

    loadData();
  }, []);

  // Save data to localStorage whenever it changes
  const saveData = useCallback((data: User[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }, []);

  const addUser = useCallback((formData: UserFormData): Promise<User> => {
    return new Promise((resolve, reject) => {
      const errors = validateUser(formData);
      if (errors.length > 0) {
        reject(errors);
        return;
      }

      const newUser = createUser(formData);
      setState(prev => {
        const updatedData = [...prev.rowData, newUser];
        saveData(updatedData);
        return { ...prev, rowData: updatedData };
      });
      resolve(newUser);
    });
  }, [saveData]);

  const updateUser = useCallback((id: string, updates: Partial<User>): Promise<User> => {
    return new Promise((resolve, reject) => {
      setState(prev => {
        const index = prev.rowData.findIndex(user => user.id === id);
        if (index === -1) {
          reject(new Error('User not found'));
          return prev;
        }

        const updatedUser = { ...prev.rowData[index], ...updates };
        const errors = validateUser(updatedUser);
        if (errors.length > 0) {
          reject(errors);
          return prev;
        }

        const updatedData = [...prev.rowData];
        updatedData[index] = updatedUser;
        saveData(updatedData);
        
        resolve(updatedUser);
        return { ...prev, rowData: updatedData };
      });
    });
  }, [saveData]);

  const deleteUser = useCallback((id: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setState(prev => {
        const updatedData = prev.rowData.filter(user => user.id !== id);
        saveData(updatedData);
        resolve(true);
        return { ...prev, rowData: updatedData };
      });
    });
  }, [saveData]);

  const refreshData = useCallback(() => {
    setState(prev => ({ ...prev, loading: true }));
    setTimeout(() => {
      setState(prev => ({ ...prev, loading: false }));
    }, 500);
  }, []);

  return {
    ...state,
    addUser,
    updateUser,
    deleteUser,
    refreshData,
  };
};