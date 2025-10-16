"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Shield,
  Trophy,
  User,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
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

const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", icon: CalendarDays, label: "Canchas", tooltip: "Reservar Cancha" },
    { href: "/torneos", icon: Trophy, label: "Torneos", tooltip: "Inscripciones" },
    { href: "/perfil", icon: User, label: "Mi Perfil", tooltip: "Mi Perfil" },
  ];
  
  const adminNavItem = { href: "/admin", icon: Shield, label: "Admin", tooltip: "Administración" };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Trophy className="h-5 w-5"/>
            </div>
            <h1 className="font-headline text-xl font-semibold text-sidebar-foreground">Bata Pádel</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.tooltip}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href={adminNavItem.href} passHref legacyBehavior>
                      <SidebarMenuButton
                        isActive={pathname === adminNavItem.href}
                        tooltip={adminNavItem.tooltip}
                      >
                        <adminNavItem.icon />
                        <span>{adminNavItem.label}</span>
                      </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 w-full p-2 rounded-md text-left hover:bg-sidebar-accent transition-colors">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={userAvatar?.imageUrl} alt="User Avatar" data-ai-hint="person portrait" />
                        <AvatarFallback>JP</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col text-sm overflow-hidden group-data-[collapsible=icon]:hidden">
                        <span className="font-semibold truncate text-sidebar-foreground">Juan Pérez</span>
                        <span className="text-sidebar-foreground/70 text-xs">juan.perez@email.com</span>
                    </div>
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/perfil">Perfil</Link></DropdownMenuItem>
                <DropdownMenuItem>Ajustes</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
            </DropdownMenuContent>
           </DropdownMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
                {/* Header content */}
            </div>
            <Button variant="ghost">Contacto</Button>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
