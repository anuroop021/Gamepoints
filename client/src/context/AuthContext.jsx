import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const AuthContext = createContext(null);

const storageKey = "gamepoints_auth";

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : { token: null, user: null };
  });
  const [loading, setLoading] = useState(Boolean(auth.token && !auth.user));

  useEffect(() => {
    if (!auth.token) {
      setLoading(false);
      return;
    }

    if (auth.user) {
      setLoading(false);
      return;
    }

    api
      .get("/auth/me")
      .then((response) => {
        const nextAuth = { token: auth.token, user: response.data };
        setAuth(nextAuth);
        localStorage.setItem(storageKey, JSON.stringify(nextAuth));
      })
      .catch(() => {
        localStorage.removeItem(storageKey);
        setAuth({ token: null, user: null });
      })
      .finally(() => setLoading(false));
  }, [auth.token, auth.user]);

  const persistAuth = (data) => {
    setAuth(data);
    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const login = async (payload) => {
    const response = await api.post("/auth/login", payload);
    persistAuth(response.data);
    return response.data;
  };

  const signup = async (payload) => {
    const response = await api.post("/auth/signup", payload);
    persistAuth(response.data);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem(storageKey);
    setAuth({ token: null, user: null });
  };

  return (
    <AuthContext.Provider
      value={{
        token: auth.token,
        user: auth.user,
        isAuthenticated: Boolean(auth.token),
        loading,
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
