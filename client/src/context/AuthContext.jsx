import { createContext } from "react";

// Create Auth Context
export const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  login: () => {},
  logout: () => {},
  isAuthenticated: () => false,
});