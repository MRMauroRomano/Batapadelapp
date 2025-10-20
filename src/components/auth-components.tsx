
"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/firebase/provider";
import {
  initiateEmailSignUp,
  initiateEmailSignIn,
} from "@/firebase/non-blocking-login";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent } from "./ui/card";
import { FirebaseError } from "firebase/app";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { AlertCircle, Eye, EyeOff } from "lucide-react";

export function PadelRacketIcon({ className }: { className?: string }) {
  return (
    <Image
      src="https://cdn-icons-png.freepik.com/512/4074/4074578.png"
      alt="Padel Racket Icon"
      width={48}
      height={48}
      className={cn("h-10 w-auto", className)}
    />
  );
}

const AuthError = ({ error }: { error: FirebaseError | null }) => {
  if (!error) return null;

  let message = "Ha ocurrido un error inesperado.";
  if (error.code === "auth/user-not-found") {
    message = "No se encontró ningún usuario con ese correo electrónico.";
  } else if (error.code === "auth/wrong-password") {
    message = "La contraseña es incorrecta.";
  } else if (error.code === "auth/email-already-in-use") {
    message = "Este correo electrónico ya está en uso por otra cuenta.";
  } else if (error.code === "auth/weak-password") {
    message = "La contraseña debe tener al menos 6 caracteres.";
  } else if (error.code === "auth/invalid-email") {
    message = "El formato del correo electrónico no es válido.";
  } else if (error.code === "auth/passwords-not-matching") {
    message = "Las contraseñas no coinciden.";
  }

  return (
    <Alert variant="destructive" className="mt-4">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Error de Autenticación</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
};


const LoginForm = () => {
  const auth = useAuth();
  const [error, setError] = useState<FirebaseError | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    try {
      await initiateEmailSignIn(auth, email, password);
    } catch (e) {
      setError(e as FirebaseError);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
       <AuthError error={error} />
      <div>
        <Label htmlFor="email">Correo Electrónico</Label>
        <div className="mt-2">
          <Input id="email" name="email" type="email" required />
        </div>
      </div>

      <div>
        <Label htmlFor="password">Contraseña</Label>
        <div className="mt-2 relative">
          <Input id="password" name="password" type={showPassword ? 'text' : 'password'} required />
          <Button type="button" variant="ghost" size="icon" className="absolute top-0 right-0 h-full px-3" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>

      <div>
        <Button type="submit" className="w-full">
          Iniciar Sesión
        </Button>
      </div>
    </form>
  );
};

const RegisterForm = () => {
  const auth = useAuth();
  const [error, setError] = useState<FirebaseError | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    if (password !== confirmPassword) {
      setError({ code: "auth/passwords-not-matching", name: 'FirebaseError', message: 'Passwords do not match' });
      return;
    }
    
    try {
      await initiateEmailSignUp(auth, email, password);
    } catch (e) {
      setError(e as FirebaseError);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <AuthError error={error} />
      <div>
        <Label htmlFor="email-register">Correo Electrónico</Label>
        <div className="mt-2">
          <Input id="email-register" name="email" type="email" required />
        </div>
      </div>

      <div>
        <Label htmlFor="password-register">Contraseña</Label>
        <div className="mt-2 relative">
          <Input id="password-register" name="password" type={showPassword ? 'text' : 'password'} required />
           <Button type="button" variant="ghost" size="icon" className="absolute top-0 right-0 h-full px-3" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>
      
       <div>
        <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
        <div className="mt-2 relative">
          <Input id="confirm-password" name="confirm-password" type={showConfirmPassword ? 'text' : 'password'} required />
          <Button type="button" variant="ghost" size="icon" className="absolute top-0 right-0 h-full px-3" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>

      <div>
        <Button type="submit" className="w-full">
          Crear Cuenta
        </Button>
      </div>
    </form>
  );
};

export const AuthForms = () => {
  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Ingresar</TabsTrigger>
        <TabsTrigger value="register">Registrarse</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <Card>
            <CardContent className="pt-6">
                <LoginForm />
            </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="register">
        <Card>
            <CardContent className="pt-6">
                <RegisterForm />
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
