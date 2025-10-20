
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  CalendarDays,
  GalleryHorizontal,
  Home,
  User,
  LogIn,
  LogOut,
  Menu,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth, useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { Skeleton } from "./ui/skeleton";

const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");

const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/reservar", label: "Reservar", icon: CalendarDays },
  { href: "/galeria", label: "Galería", icon: GalleryHorizontal },
  { href: "/perfil", label: "Perfil", icon: User, protected: true },
];

function PadelRacketIcon({className}: {className?: string}) {
  return (
    <Image 
      src="https://cdn-icons-png.freepik.com/512/4074/4074578.png"
      alt="Padel Racket Icon"
      width={24}
      height={24}
      className={cn("h-6 w-6", className)}
    />
  );
}

export const Container = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
    {...props}
  />
);


export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };
  
  const visibleNavItems = navItems.filter(item => !item.protected || (item.protected && user));

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center border-b bg-card/95 z-40 backdrop-blur-sm">
        <div className="flex items-center w-full px-4 md:px-6">
            {/* Left Section - Logo */}
            <div className="flex items-center justify-start">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-lg font-semibold"
                  >
                    <PadelRacketIcon className="invert-colors" />
                    <span className="font-headline">BATA PÁDEL</span>
                </Link>
            </div>

            {/* Center Section - Desktop Navigation */}
            <nav className="hidden flex-1 justify-center md:flex md:items-center md:gap-5 lg:gap-6">
              {visibleNavItems.map((item) => (
                 <Link
                    key={item.href}
                    href={item.href}
                    className={`text-sm font-medium transition-colors hover:text-foreground ${pathname === item.href ? 'text-foreground' : 'text-muted-foreground'}`}
                  >
                    {item.label}
                  </Link>
              ))}
            </nav>
            
            {/* Right Section - Mobile Menu & User Actions */}
            <div className="flex items-center justify-end flex-grow md:flex-grow-0">
                <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className="shrink-0 md:hidden"
                    >
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <nav className="grid gap-6 text-lg font-medium">
                      <Link
                        href="/"
                        onClick={handleLinkClick}
                        className="flex items-center gap-2 text-lg font-semibold"
                      >
                        <PadelRacketIcon className="invert-colors" />
                        <span className="font-headline">BATA PÁDEL</span>
                      </Link>
                      {visibleNavItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={handleLinkClick}
                            className={`transition-colors hover:text-foreground ${pathname === item.href ? 'text-foreground' : 'text-muted-foreground'}`}
                        >
                            {item.label}
                        </Link>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>

                <div className="flex items-center gap-2 ml-4">
                  {isUserLoading ? (
                    <Skeleton className="h-8 w-8 rounded-full" />
                  ) : user ? (
                    <>
                      <Button variant="ghost" size="icon" className="hidden md:inline-flex">
                          <Bell className="h-5 w-5" />
                          <span className="sr-only">Notificaciones</span>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="secondary" size="icon" className="rounded-full">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={user.photoURL || userAvatar?.imageUrl} alt="User Avatar" data-ai-hint="person portrait" />
                              <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <span className="sr-only">Toggle user menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild><Link href="/perfil">Perfil</Link></DropdownMenuItem>
                          <DropdownMenuItem>Ajustes</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={handleLogout}><LogOut className="mr-2"/>Cerrar Sesión</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </>
                  ) : (
                     <Button asChild>
                        <Link href="/login">
                          <LogIn className="mr-2" />
                          Ingresar
                        </Link>
                      </Button>
                  )}
                </div>
            </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col bg-background">{children}</main>
    </div>
  );
}
