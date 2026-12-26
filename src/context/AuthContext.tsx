"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface GreenBasketUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  role: "customer" | "storeManager" | "admin";
  avatar?: string;
  phone?: string;
}

interface AuthContextType {
  user: GreenBasketUser | null;
  loading: boolean;
  logout: () => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<GreenBasketUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = () => {
    try {
      const storedUser = localStorage.getItem("greenbasket-user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    } catch {
      setUser(null);
    }
  };

  useEffect(() => {
    refreshUser();

    const handleAuthChange = () => refreshUser();

    window.addEventListener("greenbasket-auth-change", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    setLoading(false);

    return () => {
      window.removeEventListener("greenbasket-auth-change", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("greenbasket-token");
    localStorage.removeItem("greenbasket-user");
    setUser(null);
    window.dispatchEvent(new Event("greenbasket-auth-change"));
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
