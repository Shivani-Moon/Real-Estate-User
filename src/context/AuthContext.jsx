import { createContext, useState } from "react";
import { api } from "../utils/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    setUser(res.data.user);
  };

  const registerUser = async (data) => {
    const res = await api.post("/auth/register", data);
    setUser(res.data.user);
  };

  return (
    <AuthContext.Provider value={{ user, login, registerUser }}>
      {children}
    </AuthContext.Provider>
  );
}
