
"use client";

import { PadelRacketIcon, AuthForms } from "@/components/auth-components";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";

export default function LoginPage() {
  useAuthRedirect();

  return (
    <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <PadelRacketIcon className="mx-auto h-12 w-auto invert-colors" />
        <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-foreground font-headline">
          Accede a tu cuenta
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <AuthForms />
      </div>
    </div>
  );
}
