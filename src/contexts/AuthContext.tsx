import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole } from '@/data/mockData';

interface AuthState {
  isLoggedIn: boolean;
  role: UserRole;
  userName: string;
  email: string;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    isLoggedIn: false,
    role: 'Admin',
    userName: '',
    email: '',
  });

  const login = (_email: string, _password: string, role: UserRole) => {
    const names: Record<UserRole, string> = {
      Admin: 'Admin User',
      'Branch Manager': 'James Kiprop',
      'Mini-site Owner': 'Mary Jeptoo',
      Customer: 'Wanjiku Mwangi',
    };
    setAuth({ isLoggedIn: true, role, userName: names[role], email: _email });
  };

  const logout = () => {
    setAuth({ isLoggedIn: false, role: 'Admin', userName: '', email: '' });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
