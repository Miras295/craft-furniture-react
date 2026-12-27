import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const AUTH_KEY = 'craft_furniture_auth_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      localStorage.removeItem(AUTH_KEY);
    } finally {
      setIsCheckingSession(false);
    }
  }, []);

  const login = (userData) => {
    const profile = {
      name: userData?.name || 'Мирас',
      role: userData?.role || 'Покупатель',
      avatar: userData?.avatar || 'https://placehold.co/40x40?text=M',
    };
    setUser(profile);
    localStorage.setItem(AUTH_KEY, JSON.stringify(profile));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isCheckingSession,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}