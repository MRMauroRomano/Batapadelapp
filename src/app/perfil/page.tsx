import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");

const upcomingReservations = [
  { id: 1, type: "Cancha", detail: "Pádel Central", date: "25 Jul, 2024", time: "18:00" },
  { id: 2, type: "Torneo", detail: "Torneo de Verano", date: "15 Ago, 2024", time: "10:00" },
];

const historyReservations = [
  { id: 3, type: "Cancha", detail: "Fútbol 5 A", date: "10 Jul, 2024", time: "20:00", status: "Completado" },
  { id: 4, type: "Cancha", detail: "Pádel Rápido", date: "02 Jul, 2024", time: "18:00", status: "Completado" },
  { id: 5, type: "Cancha", detail: "Pádel Rápido", date: "20 Jun, 2024", time: "18:00", status: "Cancelado" },
];

export default function PerfilPage() {
  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 shadow-md rounded-lg">
          <CardHeader className="flex flex-col items-center text-center p-6">
            <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
              <AvatarImage src={userAvatar?.imageUrl} data-ai-hint="person portrait" />
              <AvatarFallback>JP</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline">Juan Pérez</CardTitle>
            <CardDescription>juan.perez@email.com</CardDescription>
            <div className="flex items-center gap-2 mt-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <p className="text-sm text-muted-foreground">Nivel de Pádel: <span className="font-semibold text-foreground">4ta Categoría</span></p>
            </div>
          </CardHeader>
          <CardContent className="text-center pt-0 p-6">
            <p className="text-sm text-muted-foreground">Miembro desde: 1 Enero, 2023</p>
          </CardContent>
          <CardFooter className="p-6 pt-0">
             <Button variant="outline" className="w-full">Editar Perfil</Button>
          </CardFooter>
        </Card>
        <div className="lg:col-span-2">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="upcoming">Próximas Reservas</TabsTrigger>
              <TabsTrigger value="history">Historial</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="mt-4">
              <Card className="shadow-md rounded-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Próximas Reservas</CardTitle>
                  <CardDescription>Tus próximas reservas de canchas y torneos.</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Mobile View */}
                  <div className="space-y-4 md:hidden">
                    {upcomingReservations.map((res) => (
                      <Card key={res.id} className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{res.detail}</p>
                            <p className="text-sm text-muted-foreground">{res.date} - {res.time}</p>
                          </div>
                          <Badge variant="secondary">{res.type}</Badge>
                        </div>
                        <div className="mt-4">
                          <Button variant="destructive" size="sm" className="w-full">Cancelar</Button>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Desktop View */}
                  <Table className="hidden md:table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Detalle</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Hora</TableHead>
                        <TableHead className="text-right">Acción</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {upcomingReservations.map((res) => (
                        <TableRow key={res.id}>
                          <TableCell><Badge variant="secondary">{res.type}</Badge></TableCell>
                          <TableCell className="font-medium">{res.detail}</TableCell>
                          <TableCell>{res.date}</TableCell>
                          <TableCell>{res.time}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="destructive" size="sm">Cancelar</Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="history" className="mt-4">
              <Card className="shadow-md rounded-lg">
                 <CardHeader>
                  <CardTitle className="font-headline">Historial de Reservas</CardTitle>
                  <CardDescription>Tus reservas pasadas.</CardDescription>
                </CardHeader>
                <CardContent>
                   {/* Mobile View */}
                  <div className="space-y-4 md:hidden">
                    {historyReservations.map((res) => (
                      <Card key={res.id} className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{res.detail}</p>
                            <p className="text-sm text-muted-foreground">{res.date}</p>
                          </div>
                          <Badge variant={res.status === "Cancelado" ? "destructive" : "outline"}>
                            {res.status}
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Desktop View */}
                  <Table className="hidden md:table">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Detalle</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead className="text-right">Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {historyReservations.map((res) => (
                        <TableRow key={res.id}>
                          <TableCell className="font-medium">{res.detail}</TableCell>
                          <TableCell>{res.date}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant={res.status === "Cancelado" ? "destructive" : "outline"}>
                              {res.status}
                            </Badge>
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
      </div>
    </div>
  );
}
