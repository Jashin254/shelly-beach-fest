import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  membershipNumber: string;
  joinedDate: string;
  emailVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ error?: string }>;
  logout: () => void;
  resetPassword: (email: string) => Promise<{ error?: string }>;
  verifyEmail: (token: string) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('shelly_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const generateMembershipNumber = () => {
    return `SB-${Date.now().toString(36).toUpperCase()}`;
  };

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('shelly_users') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (!foundUser) {
      return { error: 'Invalid email or password' };
    }

    const { password: _, ...userWithoutPassword } = foundUser;
    setUser(userWithoutPassword);
    localStorage.setItem('shelly_user', JSON.stringify(userWithoutPassword));
    return {};
  };

  const register = async (name: string, email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('shelly_users') || '[]');
    
    if (users.find((u: any) => u.email === email)) {
      return { error: 'An account with this email already exists' };
    }

    const newUser = {
      id: crypto.randomUUID(),
      email,
      name,
      password,
      membershipNumber: generateMembershipNumber(),
      joinedDate: new Date().toISOString(),
      emailVerified: false,
    };

    users.push(newUser);
    localStorage.setItem('shelly_users', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('shelly_user', JSON.stringify(userWithoutPassword));
    
    return {};
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shelly_user');
  };

  const resetPassword = async (email: string) => {
    const users = JSON.parse(localStorage.getItem('shelly_users') || '[]');
    const foundUser = users.find((u: any) => u.email === email);
    
    if (!foundUser) {
      // Don't reveal if email exists
      return {};
    }
    
    // Demo: just return success
    return {};
  };

  const verifyEmail = async (token: string) => {
    if (!user) return { error: 'Not logged in' };
    
    const users = JSON.parse(localStorage.getItem('shelly_users') || '[]');
    const userIndex = users.findIndex((u: any) => u.id === user.id);
    
    if (userIndex >= 0) {
      users[userIndex].emailVerified = true;
      localStorage.setItem('shelly_users', JSON.stringify(users));
      
      const updatedUser = { ...user, emailVerified: true };
      setUser(updatedUser);
      localStorage.setItem('shelly_user', JSON.stringify(updatedUser));
    }
    
    return {};
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, resetPassword, verifyEmail }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
