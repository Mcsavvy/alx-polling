"use client";

import { useState, useEffect } from "react";
import { User } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // TODO: Implement actual authentication check
    const checkAuth = async () => {
      try {
        setLoading(true);
        // Mock authentication check
        setTimeout(() => {
          // For now, no user is authenticated
          setUser(null);
          setIsAuthenticated(false);
          setLoading(false);
        }, 500);
      } catch (err) {
        setUser(null);
        setIsAuthenticated(false);
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    // TODO: Implement actual login logic
    console.log("Login attempt:", { email, password });
    return { success: false, error: "Not implemented" };
  };

  const register = async (name: string, email: string, password: string) => {
    // TODO: Implement actual registration logic
    console.log("Registration attempt:", { name, email, password });
    return { success: false, error: "Not implemented" };
  };

  const logout = async () => {
    // TODO: Implement actual logout logic
    setUser(null);
    setIsAuthenticated(false);
  };

  return {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
  };
}
