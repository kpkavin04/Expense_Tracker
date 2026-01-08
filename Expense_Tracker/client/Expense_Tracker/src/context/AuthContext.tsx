import { createContext } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
}
// this defines the contract to define the auth data and actions that exist
export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
