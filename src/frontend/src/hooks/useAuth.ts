import { createActor } from "@/backend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

export function useAuth() {
  const {
    identity,
    login: loginII,
    clear: logoutII,
    loginStatus,
  } = useInternetIdentity();
  const { actor } = useActor(createActor);

  const isAuthenticated = useMemo(
    () => loginStatus === "success" && !!identity,
    [loginStatus, identity],
  );

  const principal = useMemo(() => identity?.getPrincipal() ?? null, [identity]);

  const { data: isAdmin = false } = useQuery<boolean>({
    queryKey: ["isAdmin", principal?.toText()],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isAdmin();
    },
    enabled: isAuthenticated && !!actor,
  });

  return {
    isAuthenticated,
    principal,
    login: loginII,
    logout: logoutII,
    isAdmin,
    loginStatus,
  };
}
