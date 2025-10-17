
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ArrowRight } from "lucide-react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';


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

type SlotStatus = 'available' | 'booked' | 'fixed';

type Availability = {
  [court: string]: { [time: string]: SlotStatus };
};

type SelectedSlot = {
    court: string;
    time: string;
    date: Date;
}

export default function CourtReservationClient({ sport }: { sport: 'padel' | 'futbol' }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [availability, setAvailability] = useState<Availability>({});
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);

  const courts = sport === 'padel' ? padelCourts : futbolCourts;
  
  const getTimeSlotsForCourt = (courtName: string) => {
    if (courtName === "CANCHA LAS MARGARITAS") {
      return margaritasTimeSlots;
    }
    if (courtName === "CANCHA DE FUTBOL 5 ADCL") {
        return futbolTimeSlots;
    }
    return defaultTimeSlots;
  };

  useEffect(() => {
    setLoading(true);
    // Simulate fetching availability for the selected date
    const timer = setTimeout(() => {
      const newAvailability: Availability = {};
      courts.forEach(court => {
        newAvailability[court] = {};
        const timeSlots = getTimeSlotsForCourt(court);
        timeSlots.forEach(time => {
            const random = Math.random();
            if (random < 0.33) {
                newAvailability[court][time] = 'fixed';
            } else if (random < 0.66) {
                newAvailability[court][time] = 'booked';
            } else {
                newAvailability[court][time] = 'available';
            }
        });
      });
      setAvailability(newAvailability);
      setLoading(false);
    }, 300); // Simulate network delay

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, sport]);
  
  const handleSlotClick = (court: string, time: string, status: SlotStatus) => {
    if (status === 'available' && date) {
      setSelectedSlot({ court, time, date });
    }
  };

  const getButtonVariant = (status: SlotStatus) => {
    switch (status) {
      case 'available':
        return 'default';
      case 'booked':
        return 'destructive';
      case 'fixed':
        return 'outline';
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
          case 'fixed':
            return 'Fijo';
          default:
            return 'No disponible';
      }
  };

  const formatSelectedDate = (date: Date) => {
    return format(date, "eeee dd 'de' MMMM", { locale: es });
  };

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
            {loading ? (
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
                                status === 'booked' ? 'bg-red-500/80 hover:bg-red-500 text-white' : 
                                status === 'fixed' ? 'bg-white text-black hover:bg-gray-200 border-border' : ''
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

        <Dialog open={!!selectedSlot} onOpenChange={(isOpen) => !isOpen && setSelectedSlot(null)}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                <DialogTitle className="text-center font-headline text-2xl">Tu Reserva</DialogTitle>
                </DialogHeader>
                <div className="py-4 text-center">
                    {selectedSlot && (
                        <>
                           <p className="text-muted-foreground">{formatSelectedDate(selectedSlot.date)}</p>
                           <p className="text-lg font-bold mt-1">Hora: {selectedSlot.time.split(' ')[0]}</p>
                           <p className="text-muted-foreground mt-1">Cancha: {selectedSlot.court}</p>
                        </>
                    )}
                </div>
                <DialogFooter>
                    <Button type="button" className="w-full" size="lg" onClick={() => setSelectedSlot(null)}>
                        Confirmar Reserva <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </>
  );
}
