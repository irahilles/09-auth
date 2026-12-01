"use client";

import { useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { checkSession, getMe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const {
    data: user,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: ["auth", "session"],
    queryFn: async () => {
      const hasValidSession = await checkSession();

      if (!hasValidSession) {
        return null;
      }

      return getMe();
    },
    retry: false,
  });

  useEffect(() => {
    if (isSuccess && user) {
      setUser(user);
    } else if (isSuccess || isError) {
      clearIsAuthenticated();
    }
  }, [user, isSuccess, isError, setUser, clearIsAuthenticated]);

  return children;
}