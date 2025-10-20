
"use client";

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
import { Star, Bell, Info, ChevronRight, Camera } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useState, useEffect } from "react";
import { useUser, useDoc, useFirestore, useCollection } from "@/firebase";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { doc, collection, query, orderBy } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");

const SettingsItem = ({ children, isLast = false }: { children: React.ReactNode, isLast?: boolean }) => (
    <div className={`flex items-center justify-between p-4 ${!isLast && 'border-b'}`}>
        {children}
    </div>
)

interface FormattedReservation {
  id: string;
  courtId: string;
  startTime: Date;
  formattedDate: string;
  formattedTime: string;
  status: string;
}


export default function PerfilPage() {
    const { user, isUserLoading } = useUser();
    const router = useRouter();
    const firestore = useFirestore();
    const { toast } = useToast();

    const userDocRef = useMemoFirebase(() => {
        if (!user || !firestore) return null;
        return doc(firestore, 'users', user.uid);
    }, [user, firestore]);

    const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);
    const { data: reservations, isLoading: reservationsLoading } = useCollection(userDocRef ? collection(firestore, 'users', user.uid, 'reservations') : null);


    const [notifications, setNotifications] = useState({
        reminders: true,
        promotions: false,
    });
    const [isPhotoDialogOpen, setIsPhotoDialogOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [creationDate, setCreationDate] = useState('');

    const [upcomingReservations, setUpcomingReservations] = useState<FormattedReservation[]>([]);
    const [historyReservations, setHistoryReservations] = useState<FormattedReservation[]>([]);


    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login?redirect=/perfil');
        }
    }, [isUserLoading, user, router]);

     useEffect(() => {
        if (user?.metadata.creationTime) {
            setCreationDate(new Date(user.metadata.creationTime).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }));
        }
    }, [user?.metadata.creationTime]);

    useEffect(() => {
        if (reservations) {
            const now = new Date();
            const formatted = reservations.map(r => {
                const startTime = r.startTime.toDate();
                return {
                    id: r.id,
                    courtId: r.courtId,
                    startTime: startTime,
                    formattedDate: format(startTime, "dd MMM, yyyy", { locale: es }),
                    formattedTime: r.time,
                    status: r.status,
                };
            });
            setUpcomingReservations(formatted.filter(r => r.startTime > now));
            setHistoryReservations(formatted.filter(r => r.startTime <= now));
        }
    }, [reservations]);


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSavePhoto = () => {
        // Here you would typically upload the file to Firebase Storage
        // and then update the user's photoURL.
        // For this demo, we'll just show a toast.
        toast({
            title: "¡Foto de perfil actualizada!",
            description: "Tus cambios se han guardado (simulación).",
        });
        setIsPhotoDialogOpen(false);
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    if (isUserLoading || !user || isProfileLoading) {
        return (
            <div className="p-4 sm:p-6 flex flex-col gap-8">
                <div className="grid gap-6 lg:grid-cols-3">
                    <Card className="lg:col-span-1 shadow-md rounded-lg self-start">
                        <CardHeader className="flex flex-col items-center text-center p-6">
                            <Skeleton className="w-24 h-24 rounded-full mb-4" />
                            <Skeleton className="h-6 w-32" />
                            <Skeleton className="h-4 w-40 mt-2" />
                        </CardHeader>
                        <CardContent className="text-center pt-0 p-6">
                            <Skeleton className="h-4 w-48 mx-auto" />
                        </CardContent>
                        <CardFooter className="p-6 pt-0">
                           <Skeleton className="h-10 w-full" />
                        </CardFooter>
                    </Card>
                    <div className="lg:col-span-2 space-y-4">
                        <Skeleton className="h-10 w-full rounded-md" />
                        <Skeleton className="h-64 w-full rounded-lg" />
                    </div>
                </div>
            </div>
        );
    }

  return (
    <>
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 shadow-md rounded-lg self-start">
          <CardHeader className="flex flex-col items-center text-center p-6">
             <div className="relative group">
                <Avatar className="w-24 h-24 mb-4 border-2 border-primary">
                  <AvatarImage src={previewUrl || user.photoURL || userAvatar?.imageUrl} data-ai-hint="person portrait" />
                  <AvatarFallback>{userProfile?.name?.[0] || user.email?.[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="icon" className="absolute bottom-4 right-0 rounded-full h-8 w-8 bg-background/80 group-hover:bg-background transition-all" onClick={() => setIsPhotoDialogOpen(true)}>
                    <Camera className="h-4 w-4"/>
                </Button>
            </div>
            <CardTitle className="font-headline">{userProfile?.name || 'Usuario'}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
            {userProfile?.padelLevel && (
                <div className="flex items-center gap-2 mt-2">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <p className="text-sm text-muted-foreground">Nivel de Pádel: <span className="font-semibold text-foreground">{userProfile.padelLevel}</span></p>
                </div>
            )}
          </CardHeader>
          <CardContent className="text-center pt-0 p-6">
            <p className="text-sm text-muted-foreground">Miembro desde: {creationDate || 'N/A'}</p>
          </CardContent>
          <CardFooter className="p-6 pt-0">
             <Button variant="outline" className="w-full">Editar Perfil</Button>
          </CardFooter>
        </Card>
        <div className="lg:col-span-2">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">Reservas</TabsTrigger>
              <TabsTrigger value="history">Historial</TabsTrigger>
              <TabsTrigger value="settings">Ajustes</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="mt-4">
              <Card className="shadow-md rounded-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Próximas Reservas</CardTitle>
                  <CardDescription>Tus reservas de canchas y torneos.</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Mobile View */}
                  <div className="space-y-4 md:hidden">
                    {reservationsLoading ? <Skeleton className="h-24 w-full" /> : 
                    upcomingReservations.length > 0 ? upcomingReservations.map((res) => (
                      <Card key={res.id} className="p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{res.courtId}</p>
                            <p className="text-sm text-muted-foreground">{res.formattedDate} - {res.formattedTime}</p>
                          </div>
                          <Badge variant="secondary">Cancha</Badge>
                        </div>
                        <div className="mt-4">
                          <Button variant="destructive" size="sm" className="w-full">Cancelar</Button>
                        </div>
                      </Card>
                    )) : <p className="text-muted-foreground text-center">No tienes próximas reservas.</p>}
                  </div>

                  {/* Desktop View */}
                   <div className="hidden md:block">
                      <Table>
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
                          {reservationsLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    <Skeleton className="h-8 w-1/2 mx-auto" />
                                </TableCell>
                            </TableRow>
                          ) : upcomingReservations.length > 0 ? (
                            upcomingReservations.map((res) => (
                            <TableRow key={res.id}>
                              <TableCell><Badge variant="secondary">Cancha</Badge></TableCell>
                              <TableCell className="font-medium">{res.courtId}</TableCell>
                              <TableCell>{res.formattedDate}</TableCell>
                              <TableCell>{res.formattedTime}</TableCell>
                              <TableCell className="text-right">
                                <Button variant="destructive" size="sm">Cancelar</Button>
                              </TableCell>
                            </TableRow>
                          ))
                          ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No tienes próximas reservas.
                                </TableCell>
                            </TableRow>
                           )}
                        </TableBody>
                      </Table>
                   </div>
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
                    {reservationsLoading ? <Skeleton className="h-24 w-full" /> :
                    historyReservations.length > 0 ? historyReservations.map((res) => (
                      <Card key={res.id} className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{res.courtId}</p>
                            <p className="text-sm text-muted-foreground">{res.formattedDate}</p>
                          </div>
                          <Badge variant={res.status === "cancelled" ? "destructive" : "outline"}>
                            {res.status === "cancelled" ? "Cancelado" : "Completado"}
                          </Badge>
                        </div>
                      </Card>
                    )) : <p className="text-muted-foreground text-center">No tienes reservas en tu historial.</p>}
                  </div>

                  {/* Desktop View */}
                  <div className="hidden md:block">
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Detalle</TableHead>
                            <TableHead>Fecha</TableHead>
                            <TableHead className="text-right">Estado</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                         {reservationsLoading ? (
                             <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center">
                                    <Skeleton className="h-8 w-1/2 mx-auto" />
                                </TableCell>
                            </TableRow>
                         ) : historyReservations.length > 0 ? (
                            historyReservations.map((res) => (
                                <TableRow key={res.id}>
                                <TableCell className="font-medium">{res.courtId}</TableCell>
                                <TableCell>{res.formattedDate}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={res.status === "cancelled" ? "destructive" : "outline"}>
                                    {res.status === "cancelled" ? "Cancelado" : "Completado"}
                                    </Badge>
                                </TableCell>
                                </TableRow>
                            ))
                         ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="h-24 text-center">
                                     No tienes reservas en tu historial.
                                </TableCell>
                            </TableRow>
                         )}
                        </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
             <TabsContent value="settings" className="mt-4">
                <div className="space-y-6">
                     <Card className="shadow-md rounded-lg">
                        <CardHeader className="flex-row items-center gap-4">
                            <Bell className="w-6 h-6" />
                            <CardTitle className="font-headline mb-0">Ajustes de Notificaciones</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                           <SettingsItem>
                                <div>
                                    <Label htmlFor="reservation-reminders" className="font-medium">Recordatorios de Reserva</Label>
                                    <p className="text-sm text-muted-foreground">Recibirás un recordatorio 1 hora antes de tu partido.</p>
                                </div>
                                <Switch
                                    id="reservation-reminders"
                                    checked={notifications.reminders}
                                    onCheckedChange={() => setNotifications(prev => ({...prev, reminders: !prev.reminders}))}
                                />
                           </SettingsItem>
                           <SettingsItem isLast>
                                <div>
                                    <Label htmlFor="news-promotions" className="font-medium">Novedades y Promociones</Label>
                                    <p className="text-sm text-muted-foreground">Mantente al día con las últimas noticias del club.</p>
                                </div>
                                <Switch
                                    id="news-promotions"
                                    checked={notifications.promotions}
                                    onCheckedChange={() => setNotifications(prev => ({...prev, promotions: !prev.promotions}))}
                                />
                           </SettingsItem>
                        </CardContent>
                     </Card>
                     <Card className="shadow-md rounded-lg">
                        <CardHeader className="flex-row items-center gap-4">
                            <Info className="w-6 h-6" />
                            <CardTitle className="font-headline mb-0">Información de la App</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                           <SettingsItem>
                               <p className="font-medium">Políticas de Cancelación</p>
                               <Button variant="ghost" size="icon"><ChevronRight className="w-5 h-5 text-muted-foreground" /></Button>
                           </SettingsItem>
                            <SettingsItem>
                               <p className="font-medium">Política de Privacidad</p>
                               <Button variant="ghost" size="icon"><ChevronRight className="w-5 h-5 text-muted-foreground" /></Button>
                           </SettingsItem>
                           <SettingsItem isLast>
                               <p className="font-medium">Versión de la App</p>
                               <p className="text-sm text-muted-foreground">1.0.0 (Demo)</p>
                           </SettingsItem>
                        </CardContent>
                     </Card>
                </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
    <Dialog open={isPhotoDialogOpen} onOpenChange={setIsPhotoDialogOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Cambiar Foto de Perfil</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center gap-4 py-4">
                <Avatar className="w-32 h-32 border-2 border-primary">
                    <AvatarImage src={previewUrl || user.photoURL || userAvatar?.imageUrl} />
                    <AvatarFallback>{userProfile?.name?.[0] || user.email?.[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <Input type="file" accept="image/*" onChange={handleFileChange} />
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setIsPhotoDialogOpen(false)}>Cancelar</Button>
                <Button onClick={handleSavePhoto} disabled={!selectedFile}>Guardar Foto</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </>
  );
}

    