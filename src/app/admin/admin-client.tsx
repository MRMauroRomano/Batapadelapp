
"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useCollection, useFirestore } from "@/firebase";
import { collection, query, collectionGroup } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { useMemoFirebase } from "@/firebase/provider";


const UserTable = () => {
    const firestore = useFirestore();
    const usersCollection = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
    const { data: users, isLoading } = useCollection(usersCollection);
     const [clientUsers, setClientUsers] = useState<any[]>([]);

    useEffect(() => {
        if (users) {
            const formattedUsers = users.map(u => ({
                ...u,
                creationDate: u.metadata?.creationTime ? new Date(u.metadata.creationTime).toLocaleDateString('es-ES') : 'N/A'
            }));
            setClientUsers(formattedUsers);
        }
    }, [users]);

    if (isLoading) {
        return (
            <div className="space-y-2 mt-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Miembro desde</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {clientUsers && clientUsers.map((u) => (
                    <TableRow key={u.id}>
                        <TableCell className="font-medium">{u.name || 'N/A'}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.creationDate}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="destructive" size="sm">Eliminar</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

const ReservationsTable = () => {
    const firestore = useFirestore();
    const reservationsQuery = useMemoFirebase(
      () => firestore ? query(collectionGroup(firestore, 'reservations')) : null,
      [firestore]
    );
    const { data: reservations, isLoading } = useCollection(reservationsQuery);
    const [clientReservations, setClientReservations] = useState<any[]>([]);

    useEffect(() => {
        if (reservations) {
            const formattedReservations = reservations.map(r => ({
                ...r,
                reservationDate: r.startTime ? new Date(r.startTime.seconds * 1000).toLocaleDateString('es-ES') : 'N/A'
            }));
            setClientReservations(formattedReservations);
        }
    }, [reservations]);


     if (isLoading) {
        return (
            <div className="space-y-2 mt-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Usuario (ID)</TableHead>
                    <TableHead>Cancha</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Hora</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {clientReservations && clientReservations.map((r) => (
                    <TableRow key={r.id}>
                        <TableCell className="font-medium">{r.userId}</TableCell>
                        <TableCell>{r.courtId}</TableCell>
                        <TableCell>{r.reservationDate}</TableCell>
                        <TableCell>{r.time}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Editar</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Cancelar</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}


export default function AdminClient() {
    return (
      <Tabs defaultValue="reservations" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reservations">Reservas</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
        </TabsList>
        
        <TabsContent value="reservations">
             <Card className="shadow-md rounded-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Todas las Reservas</CardTitle>
                  <CardDescription>Listado completo de todas las reservas de canchas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ReservationsTable />
                </CardContent>
             </Card>
        </TabsContent>

        <TabsContent value="users">
            <Card className="shadow-md rounded-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Gestión de Usuarios</CardTitle>
                    <CardDescription>Listado de todos los usuarios registrados en la plataforma.</CardDescription>
                </CardHeader>
                <CardContent>
                   <UserTable />
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    );
}

    