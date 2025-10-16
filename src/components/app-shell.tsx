"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  GalleryHorizontal,
  Home,
  Menu,
  Trophy,
  BarChart,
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

const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");

const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/reservar", label: "Reservar", icon: CalendarDays },
  { href: "/torneos", label: "Torneos", icon: Trophy },
  { href: "/resultados", label: "Resultados", icon: BarChart },
  { href: "/galeria", label: "Galería", icon: GalleryHorizontal },
];

function PadelRacketIcon({className}: {className?: string}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className || "h-6 w-6"}
    >
      <circle cx="15" cy="9" r="6" />
      <path d="m11.5 12.5-8 8" />
      <path d="m14 8 h2" />
      <path d="m17 11 v-2" />
    </svg>
  );
}

const Container = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mx-auto w-full max-w-7xl px-4 md:px-6", className)}
    {...props}
  />
);


export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center border-b bg-card/95 z-40 backdrop-blur-sm">
        <Container className="flex items-center w-full">
            {/* Left Section - Logo */}
            <div className="flex items-center justify-start">
                <Link
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold md:text-base"
                  >
                    <PadelRacketIcon />
                    <span className="font-headline hidden md:inline-block">BATA PÁDEL</span>
                </Link>
            </div>

            {/* Center Section - Desktop Navigation */}
            <nav className="hidden flex-1 justify-center md:flex md:items-center md:gap-5 lg:gap-6">
              {navItems.map((item) => (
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
                <Sheet>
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
                        href="#"
                        className="flex items-center gap-2 text-lg font-semibold"
                      >
                        <PadelRacketIcon />
                        <span className="font-headline">BATA PÁDEL</span>
                      </Link>
                      {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`transition-colors hover:text-foreground ${pathname === item.href ? 'text-foreground' : 'text-muted-foreground'}`}
                        >
                            {item.label}
                        </Link>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="hidden md:inline-flex">
                        <Bell className="h-5 w-5" />
                        <span className="sr-only">Notificaciones</span>
                    </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="secondary" size="icon" className="rounded-full">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={userAvatar?.imageUrl} alt="User Avatar" data-ai-hint="person portrait" />
                          <AvatarFallback>JP</AvatarFallback>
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
                      <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
            </div>
        </Container>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-0 lg:gap-6 lg:p-0">{children}</main>
    </div>
  );
}
