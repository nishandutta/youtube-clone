import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const tokenFromStorage = localStorage.getItem("token");
  const userFromStorage = localStorage.getItem("user");
  const [token, setToken] = useState(tokenFromStorage || null);
  const [user, setUser] = useState(userFromStorage ? JSON.parse(userFromStorage) : null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  async function login(email, password) {
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      // expect { token, user }
      setToken(res.data.token);
      setUser(res.data.user);
      setLoading(false);
      navigate("/");
      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err?.response?.data?.message || err.message };
    }
  }

  async function register(username, email, password) {
    setLoading(true);
    try {
      const res = await api.post("/auth/register", { username, email, password });
      setLoading(false);
      navigate("/login");
      return { success: true, message: res.data.message };
    } catch (err) {
      setLoading(false);
      return { success: false, message: err?.response?.data?.message || err.message };
    }
  }

  function logout() {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  const value = { token, user, loading, login, register, logout, setUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
