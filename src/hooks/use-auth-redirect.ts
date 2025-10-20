
"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/firebase";

export const useAuthRedirect = () => {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push(redirect || "/perfil");
    }
  }, [isUserLoading, user, router, redirect]);
};
