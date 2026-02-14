import { createContext, useContext, useState, useCallback, useEffect } from "react";

interface AuthState {
  token: string | null;
  userId: string | null;
  name: string | null;
}

interface AuthCtx extends AuthState {
  login: (token: string, userId: string, name: string) => void;
  logout: () => void;
  isLoggedIn: boolean;
}

export const AuthContext = createContext<AuthCtx | null>(null);

export function useAuth(): AuthCtx {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthContext.Provider");
  return ctx;
}

export function useAuthState(): AuthCtx {
  const [state, setState] = useState<AuthState>(() => ({
    token: localStorage.getItem("token"),
    userId: localStorage.getItem("userId"),
    name: localStorage.getItem("name"),
  }));

  const login = useCallback((token: string, userId: string, name: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
    localStorage.setItem("name", name);
    setState({ token, userId, name });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("name");
    setState({ token: null, userId: null, name: null });
  }, []);

  // listen for auth:expired from grpc client
  useEffect(() => {
    const handler = () => logout();
    window.addEventListener("auth:expired", handler);
    return () => window.removeEventListener("auth:expired", handler);
  }, [logout]);

  return { ...state, login, logout, isLoggedIn: !!state.token };
}
