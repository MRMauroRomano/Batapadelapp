
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ArrowRight, CheckCircle, Clipboard, Upload } from "lucide-react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useUser, useFirestore, useCollection, addDocumentNonBlocking } from "@/firebase";
import { collection, query, where, Timestamp } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/provider";
import { Skeleton } from "@/components/ui/skeleton";


const defaultTimeSlots = [
  "09:00 - 10:30", "10:30 - 12:00", "12:00 - 13:30", "13:30 - 15:00",
  "15:00 - 16:30", "16:30 - 18:00", "18:00 - 19:30", "19:30 - 21:00",
  "21:00 - 22:30", "22:30 - 00:00"
];

const margaritasTimeSlots = [
  "14:30 - 16:00", "16:00 - 17:30", "17:30 - 19:00",
  "19:00 - 20:30", "20:30 - 22:00", "22:00 - 23:30", "23:30 - 01:00"
];

const futbolTimeSlots = [
  "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00", "16:00 - 17:00",
  "17:00 - 18:00", "18:00 - 19:00", "19:00 - 20:00", "20:00 - 21:00",
  "21:00 - 22:00", "22:00 - 23:00", "23:00 - 00:00"
];


const padelCourts = ["CANCHA LAS MARGARITAS", "CANCHA ADCL"];
const futbolCourts = ["CANCHA DE FUTBOL 5 ADCL"];

type SlotStatus = 'available' | 'booked';

type Availability = {
  [court: string]: { [time: string]: SlotStatus };
};

type SelectedSlot = {
    court: string;
    time: string;
    date: Date;
}

const TransferData = ({ label, value }: { label: string, value: string }) => {
    const { toast } = useToast();

    const copyToClipboard = () => {
        navigator.clipboard.writeText(value);
        toast({
            title: "Copiado!",
            description: `${label} copiado al portapapeles.`,
        })
    };

    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-mono font-semibold">{value}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Clipboard className="h-4 w-4" />
            </Button>
        </div>
    )
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function CourtReservationClient({ sport }: { sport: 'padel' | 'futbol' }) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [availability, setAvailability] = useState<Availability>({});
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [reservationConfirmed, setReservationConfirmed] = useState(false);
  const [receipt, setReceipt] = useState<File | null>(null);
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const courts = sport === 'padel' ? padelCourts : futbolCourts;
  
  const reservationsQuery = useMemoFirebase(() => {
    if (!firestore || !date) return null;
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    
    return query(
        collection(firestore, "reservations"),
        where('startTime', '>=', Timestamp.fromDate(startOfDay)),
        where('startTime', '<=', Timestamp.fromDate(endOfDay))
    );
  }, [firestore, date]);

  const { data: reservations, isLoading: reservationsLoading } = useCollection(reservationsQuery);
  
  const getTimeSlotsForCourt = (courtName: string) => {
    if (courtName === "CANCHA LAS MARGARITAS") {
      return margaritasTimeSlots;
    }
    if (courtName === "CANCHA DE FUTBOL 5 ADCL") {
        return futbolTimeSlots;
    }
    return defaultTimeSlots;
  };

  const getDepositPrice = (courtName: string | undefined) => {
    if (!courtName) return 0;
    if (courtName === "CANCHA LAS MARGARITAS") {
        return 5000;
    }
    if (courtName === "CANCHA ADCL") {
        return 3000;
    }
    if (courtName === "CANCHA DE FUTBOL 5 ADCL") {
        return 3000;
    }
    return 0;
  };

  useEffect(() => {
    setDate(new Date());
  }, []);

  useEffect(() => {
    if (!date) return;

    const newAvailability: Availability = {};
    courts.forEach(court => {
        newAvailability[court] = {};
        const timeSlots = getTimeSlotsForCourt(court);
        timeSlots.forEach(time => {
            newAvailability[court][time] = 'available';
        });
    });

    reservations?.forEach(reservation => {
        const court = reservation.courtId;
        const time = reservation.time;
        if (newAvailability[court] && newAvailability[court][time]) {
            newAvailability[court][time] = 'booked';
        }
    });

    setAvailability(newAvailability);
  }, [date, sport, reservations, courts]);
  
  const handleSlotClick = (court: string, time: string, status: SlotStatus) => {
    if (!user && !isUserLoading) {
        router.push('/login?redirect=/reservar');
        return;
    }
    if (status === 'available' && date) {
      setSelectedSlot({ court, time, date });
      setShowPayment(false);
    }
  };

  const handleCloseDialog = () => {
    setSelectedSlot(null);
    setShowPayment(false);
    setReceipt(null);
    setReservationConfirmed(false);
  }

  const handleConfirmReservation = () => {
    setShowPayment(true);
  }

  const handleFinalize = () => {
    if (!selectedSlot || !user || !firestore) return;

    // This is a simplified logic. In a real app, you'd upload the receipt to Firebase Storage,
    // get the URL, and then save the reservation.
    // For now, we save the reservation and simulate the upload.

    const [startTimeStr] = selectedSlot.time.split(' - ');
    const [hours, minutes] = startTimeStr.split(':').map(Number);
    
    const reservationDate = new Date(selectedSlot.date);
    reservationDate.setHours(hours, minutes, 0, 0);

    const newReservation = {
        userId: user.uid,
        courtId: selectedSlot.court,
        startTime: Timestamp.fromDate(reservationDate),
        time: selectedSlot.time, // For easier display
        status: 'confirmed',
        paymentProof: 'simulated_receipt_url', // Placeholder
    };

    addDocumentNonBlocking(collection(firestore, 'reservations'), newReservation);
    
    // Add to user's subcollection too for easy querying
    addDocumentNonBlocking(collection(firestore, 'users', user.uid, 'reservations'), newReservation);

    toast({
        description: "Su reserva ha sido registrada",
    });
    setReservationConfirmed(true);
  }

  const handleNotifyOwner = () => {
    if (!selectedSlot) return;
    const message = `¡Hola! Acabo de hacer una reserva para el día ${formatSelectedDate(selectedSlot.date)} a las ${selectedSlot.time.split(' ')[0]}hs en la cancha ${selectedSlot.court}. Adjunté el comprobante de pago en la app. ¡Gracias!`;
    const whatsappUrl = `https://wa.me/3573501440?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getButtonVariant = (status: SlotStatus) => {
    switch (status) {
      case 'available':
        return 'default';
      case 'booked':
        return 'destructive';
      default:
        return 'secondary';
    }
  };
  
  const getButtonText = (status: SlotStatus) => {
      switch (status) {
          case 'available':
            return 'Disponible';
          case 'booked':
            return 'Reservado';
          default:
            return 'No disponible';
      }
  };

  const formatSelectedDate = (date: Date | null) => {
    if (!date) return '';
    return format(date, "eeee dd 'de' MMMM", { locale: es });
  };
  
  const [formattedDate, setFormattedDate] = useState('');
  
  useEffect(() => {
    if (selectedSlot?.date) {
      setFormattedDate(formatSelectedDate(selectedSlot.date));
    }
  }, [selectedSlot?.date]);


  return (
    <>
        <div className="grid lg:grid-cols-3 gap-8 mt-6">
        <div className="lg:col-span-1">
            <Card className="shadow-md rounded-lg">
            <CardHeader>
                <CardTitle className="font-headline">Seleccionar Fecha</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center p-0">
                <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md"
                disabled={(d) => d < new Date(new Date().setHours(0,0,0,0))}
                />
            </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-2 space-y-6">
            {reservationsLoading ? (
                Array.from({ length: courts.length }).map((_, i) => (
                    <Card key={i} className="shadow-md rounded-lg p-6 animate-pulse">
                        <div className="h-6 bg-muted-foreground/20 rounded w-1/3 mb-4"></div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                            {Array.from({ length: 8 }).map((_, j) => (
                                <div key={j} className="h-12 bg-muted-foreground/20 rounded-md"></div>
                            ))}
                        </div>
                    </Card>
                ))
            ) : (
            courts.map((court) => (
                <Card key={court} className="shadow-md rounded-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-xl">{court}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {getTimeSlotsForCourt(court).map((time) => {
                        const status = availability[court]?.[time] ?? 'booked';
                        return (
                        <Button
                            key={time}
                            variant={getButtonVariant(status)}
                            disabled={status !== 'available'}
                            className={cn("flex-col h-auto py-2", 
                                status === 'available' ? 'bg-blue-400/80 hover:bg-blue-400 text-white' :
                                status === 'booked' ? 'bg-red-500/80 hover:bg-red-500 text-white line-through' : ''
                            )}
                            onClick={() => handleSlotClick(court, time, status)}
                        >
                            <span className="font-semibold text-sm">{time.split(' ')[0]}</span>
                            <span className="text-xs">
                            {getButtonText(status)}
                            </span>
                        </Button>
                        );
                    })}
                    </div>
                </CardContent>
                </Card>
            ))
            )}
        </div>
        </div>

        <Dialog open={!!selectedSlot} onOpenChange={(isOpen) => !isOpen && handleCloseDialog()}>
            <DialogContent className="sm:max-w-lg">
                {reservationConfirmed && selectedSlot ? (
                    <div className="flex flex-col items-center text-center p-4">
                        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                        <h2 className="font-headline text-2xl font-bold">¡Reserva Confirmada!</h2>
                        <p className="text-muted-foreground mt-2 mb-6">Tu reserva ha sido registrada exitosamente. ¡A jugar!</p>
                        
                        <Card className="w-full text-left p-4 bg-muted/50 mb-6">
                            <CardHeader className="p-2">
                                <CardTitle className="text-lg">Detalles de la Reserva</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 p-2 text-sm">
                                <p><span className="font-semibold">Cancha:</span> {selectedSlot.court}</p>
                                <p><span className="font-semibold">Fecha:</span> {formattedDate}</p>
                                <p><span className="font-semibold">Hora:</span> {selectedSlot.time.split(' ')[0]}hs</p>
                            </CardContent>
                        </Card>

                        <div className="w-full space-y-2">
                           <Button className="w-full bg-green-600 hover:bg-green-700" onClick={handleNotifyOwner}>
                                <WhatsAppIcon className="mr-2 h-5 w-5" />
                                Notificar al Complejo por WhatsApp
                            </Button>
                             <Button variant="outline" className="w-full" onClick={() => router.push('/perfil')}>
                                Ver mis reservas
                            </Button>
                            <Button variant="outline" className="w-full" onClick={() => router.push('/')}>
                                Volver al Inicio
                            </Button>
                        </div>
                    </div>
                ) : !showPayment ? (
                    <>
                        <DialogHeader>
                        <DialogTitle className="text-center font-headline text-2xl">Tu Reserva</DialogTitle>
                        </DialogHeader>
                        <div className="py-4 text-center">
                            {selectedSlot && (
                                <>
                                <p className="text-muted-foreground">{formattedDate}</p>
                                <p className="text-lg font-bold mt-1">Hora: {selectedSlot.time.split(' ')[0]}</p>
                                <p className="text-muted-foreground mt-1">Cancha: {selectedSlot.court}</p>
                                </>
                            )}
                        </div>
                        <DialogFooter>
                            <Button type="button" className="w-full" size="lg" onClick={handleConfirmReservation}>
                                Confirmar Reserva <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </DialogFooter>
                    </>
                ) : (
                    <ScrollArea className="max-h-[80vh] p-2">
                        <div className="flex flex-col items-center text-center px-4">
                            <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                            <h2 className="font-headline text-2xl font-bold">Confirma tu Reserva</h2>
                            <p className="text-muted-foreground mt-2 mb-6">Para finalizar, realiza la transferencia del depósito y sube el comprobante.</p>
                        </div>

                        <Card className="bg-muted/50 p-6 mb-6">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Valor de la Seña</p>
                                <p className="text-3xl font-bold text-primary">{getDepositPrice(selectedSlot?.court)} ARS</p>
                            </div>
                        </Card>
                        
                        <Card className="p-6 mb-6">
                            <h3 className="font-headline text-lg font-semibold mb-4">Datos para la Transferencia</h3>
                            <div className="space-y-4">
                                <TransferData label="Banco" value="Mercado Pago" />
                                <TransferData label="CVU" value="0000003100043930426041" />
                                <TransferData label="Alias" value="batapadel.mp" />
                                <TransferData label="Nombre" value="Adrian Alberto Perrone" />
                            </div>
                        </Card>

                        <div className="grid w-full max-w-sm items-center gap-1.5 mb-6 px-4">
                            <Label htmlFor="picture">Subir Comprobante</Label>
                            <div className="flex w-full justify-center items-center">
                                <Input id="picture" type="file" className="flex-grow" onChange={(e) => setReceipt(e.target.files ? e.target.files[0] : null)} />
                                <Button type="submit" size="icon" variant="outline" className="ml-2">
                                    <Upload className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="px-4">
                            <Button type="button" className="w-full" size="lg" onClick={handleFinalize} disabled={!receipt}>
                                Finalizar Reserva
                            </Button>
                        </div>
                    </ScrollArea>
                )}
            </DialogContent>
        </Dialog>
    </>
  );
}

    