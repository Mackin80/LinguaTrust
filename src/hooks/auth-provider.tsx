
'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { users as initialUsers } from '@/lib/data';
import { useToast } from './use-toast';

// This would typically be a database call.
// For this example, we'll use a mock user list that can be modified.
let users = [...initialUsers];

type User = {
    id: string;
    fullName: string;
    email: string;
    password?: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  signup: (fullName: string, email: string, password: string) => void;
  isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  signup: () => {},
  isLoading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedAuthState = localStorage.getItem('isAuthenticated');
    if (storedAuthState === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, password: string) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('isAuthenticated', 'true');
        setIsAuthenticated(true);
    } else {
        throw new Error('Invalid email or password.');
    }
  };

  const logout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };
  
  const signup = (fullName: string, email: string, password: string) => {
      const userExists = users.some(u => u.email === email);
      if (userExists) {
          throw new Error('User with this email already exists.');
      }

      const newUser: User = {
          id: String(users.length + 1),
          fullName,
          email,
          password,
      };

      // In a real app, you would send this to a server.
      // For this demo, we're adding it to our in-memory list.
      users.push(newUser);
      console.log('Updated user list:', users);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, signup, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
