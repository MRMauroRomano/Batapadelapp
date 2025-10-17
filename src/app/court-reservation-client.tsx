"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

const timeSlots = [
  "09:00 - 10:30", "10:30 - 12:00", "12:00 - 13:30", "13:30 - 15:00",
  "15:00 - 16:30", "16:30 - 18:00", "18:00 - 19:30", "19:30 - 21:00"
];
const padelCourts = ["CANCHA LAS MARGARITAS", "CANCHA ADCL"];
const futbolCourts = ["cancha futbol adcl"];

type Availability = {
  [court: string]: { [time: string]: boolean };
};

export default function CourtReservationClient({ sport }: { sport: 'padel' | 'futbol' }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [availability, setAvailability] = useState<Availability>({});
  const [loading, setLoading] = useState(true);

  const courts = sport === 'padel' ? padelCourts : futbolCourts;

  useEffect(() => {
    setLoading(true);
    // Simulate fetching availability for the selected date
    const timer = setTimeout(() => {
      const newAvailability: Availability = {};
      courts.forEach(court => {
        newAvailability[court] = {};
        timeSlots.forEach(time => {
          newAvailability[court][time] = Math.random() > 0.4;
        });
      });
      setAvailability(newAvailability);
      setLoading(false);
    }, 300); // Simulate network delay

    return () => clearTimeout(timer);
  }, [date, courts]);

  return (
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
                  {timeSlots.map((time) => {
                    const isAvailable = availability[court]?.[time] ?? false;
                    return (
                      <Button
                        key={time}
                        variant={isAvailable ? "default" : "destructive"}
                        disabled={!isAvailable}
                        className={`flex-col h-auto py-2 text-white ${isAvailable ? 'bg-blue-400 hover:bg-blue-500' : 'bg-red-500 hover:bg-red-600'}`}
                      >
                        <span className="font-semibold text-sm">{time}</span>
                        <span className="text-xs">
                          {isAvailable ? "Disponible" : "Reservado"}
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
  );
}
