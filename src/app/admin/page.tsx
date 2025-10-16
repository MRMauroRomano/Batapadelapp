import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, XCircle, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const receiptImage = PlaceHolderImages.find((p) => p.id === "payment-receipt");

const payments = [
    { id: 1, user: "Ana Gómez", tournament: "Torneo de Verano", date: "10 Jul, 2024", status: "Pendiente" },
    { id: 2, user: "Luis Fernández", tournament: "Copa Amateur", date: "11 Jul, 2024", status: "Aprobado" },
    { id: 3, user: "Carla Ríos", tournament: "Torneo de Verano", date: "12 Jul, 2024", status: "Rechazado" },
];

const users = [
    { id: 1, name: "Juan Pérez", email: "juan.perez@email.com", joinDate: "01 Ene, 2023" },
    { id: 2, name: "Ana Gómez", email: "ana.gomez@email.com", joinDate: "15 Feb, 2023" },
    { id: 3, name: "Luis Fernández", email: "luis.fernandez@email.com", joinDate: "20 Mar, 2024" },
];

const reservations = [
    { id: 1, user: "Juan Pérez", court: "Pádel Central", date: "25 Jul, 2024", time: "18:00" },
    { id: 2, user: "Ana Gómez", court: "Pádel Rápido", date: "25 Jul, 2024", time: "19:30" },
    { id: 3, user: "Invitado", court: "Fútbol 5 A", date: "26 Jul, 2024", time: "20:00" },
];

export default function AdminPage() {
  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Panel de Administración</h1>
        <p className="text-muted-foreground mt-2">Gestiona usuarios, reservas y pagos.</p>
      </div>

      <Tabs defaultValue="payments" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="payments">Pagos de Torneos</TabsTrigger>
          <TabsTrigger value="reservations">Reservas</TabsTrigger>
          <TabsTrigger value="users">Usuarios</TabsTrigger>
        </TabsList>

        <TabsContent value="payments">
          <Card className="shadow-md rounded-lg">
            <CardHeader>
              <CardTitle className="font-headline">Verificación de Pagos</CardTitle>
              <CardDescription>Aprobar o rechazar los comprobantes de pago para inscripciones a torneos.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Torneo</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.user}</TableCell>
                      <TableCell>{p.tournament}</TableCell>
                      <TableCell>{p.date}</TableCell>
                      <TableCell>
                        <Badge variant={p.status === "Pendiente" ? "secondary" : p.status === "Aprobado" ? "outline" : "destructive"}>
                            {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                         {p.status === 'Pendiente' && receiptImage && (
                            <div className="flex items-center justify-end gap-2">
                                <Image src={receiptImage.imageUrl} alt="comprobante" width={32} height={48} className="inline-block border rounded-md cursor-pointer hover:opacity-80 transition-opacity" data-ai-hint={receiptImage.imageHint} />
                                <Button size="icon" variant="ghost" className="h-8 w-8"><CheckCircle className="h-4 w-4" /></Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive"><XCircle className="h-4 w-4" /></Button>
                            </div>
                         )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="reservations">
             <Card className="shadow-md rounded-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Todas las Reservas</CardTitle>
                  <CardDescription>Listado completo de todas las reservas de canchas.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Usuario</TableHead>
                                <TableHead>Cancha</TableHead>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Hora</TableHead>
                                <TableHead className="text-right">Acciones</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reservations.map((r) => (
                                <TableRow key={r.id}>
                                    <TableCell className="font-medium">{r.user}</TableCell>
                                    <TableCell>{r.court}</TableCell>
                                    <TableCell>{r.date}</TableCell>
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
                            {users.map((u) => (
                                <TableRow key={u.id}>
                                    <TableCell className="font-medium">{u.name}</TableCell>
                                    <TableCell>{u.email}</TableCell>
                                    <TableCell>{u.joinDate}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="destructive" size="sm">Eliminar</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
