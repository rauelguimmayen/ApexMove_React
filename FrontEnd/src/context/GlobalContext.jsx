import { createContext, useContext, useState, useCallback } from "react";
import api from "../api";

const GlobalContext = createContext(null);

export function GlobalProvider({ children }) {
  const [user, setUser] = useState({
    token: localStorage.getItem("token"),
    email: null,
    isAdmin: null,
  });

  const getUserDetails = useCallback(async (token) => {
    if (!token) {
      setUser({ token: null, email: null, isAdmin: null });
      return;
    }

    const { data } = await api.get("/users/details", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setUser({ token, email: data.email, isAdmin: data.isAdmin });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser({ token: null, email: null, isAdmin: null });
  }, []);

  return (
    <GlobalContext.Provider value={{ user, setUser, getUserDetails, logout }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobalStore() {
  const ctx = useContext(GlobalContext);
  if (!ctx) {
    throw new Error("useGlobalStore must be used within a GlobalProvider");
  }
  return ctx;
}
