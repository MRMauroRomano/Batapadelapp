
"use client";

import { useState } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import CourtReservationClient from "../court-reservation-client";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

function PadelRacketIcon({ className }: { className?: string }) {
  return (
    <Image
      src="https://cdn-icons-png.freepik.com/512/4074/4074578.png"
      alt="Padel Racket Icon"
      width={24}
      height={24}
      className={className || "h-6 w-6"}
    />
  );
}

function FutbolIcon({className}: {className?: string}) {
    return (
        <Image
            src="https://cdn-icons-png.freepik.com/512/4074/4074574.png"
            alt="Futbol Icon"
            width={24}
            height={24}
            className={className || "h-6 w-6"}
        />
    )
}


export default function ReservarPage() {
  const [selectedSport, setSelectedSport] = useState<'padel' | 'futbol' | null>(null);
  
  const padelCourtImage = PlaceHolderImages.find((p) => p.id === "padel-court-selection");
  const futbolCourtImage = PlaceHolderImages.find((p) => p.id === "futbol-court-selection");

  if (selectedSport) {
    return (
        <div className="p-4 sm:p-6 flex flex-col gap-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" onClick={() => setSelectedSport(null)}>
                    <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                    <h1 className="font-headline text-3xl font-bold tracking-tight">
                        Reserva de Canchas de {selectedSport === 'padel' ? 'Pádel' : 'Fútbol'}
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Elige una fecha y reserva tu cancha.
                    </p>
                </div>
            </div>
            <CourtReservationClient sport={selectedSport} />
        </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8 items-center">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Elige un Deporte
        </h1>
        <p className="text-muted-foreground mt-2 max-w-md">
          Selecciona el deporte que quieres jugar para ver las canchas disponibles.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card className="overflow-hidden cursor-pointer group" onClick={() => setSelectedSport('padel')}>
            {padelCourtImage && (
              <div className="relative h-64">
                <Image 
                    src={padelCourtImage.imageUrl}
                    alt={padelCourtImage.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={padelCourtImage.imageHint}
                />
              </div>
            )}
            <CardContent className="p-6 flex items-center justify-center gap-4">
              <PadelRacketIcon className="h-8 w-8 invert-colors" />
              <p className="text-2xl font-bold font-headline">Pádel</p>
            </CardContent>
        </Card>
        <Card className="overflow-hidden cursor-pointer group" onClick={() => setSelectedSport('futbol')}>
            {futbolCourtImage && (
                <div className="relative h-64">
                    <Image 
                        src={futbolCourtImage.imageUrl}
                        alt={futbolCourtImage.description}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={futbolCourtImage.imageHint}
                    />
                </div>
            )}
            <CardContent className="p-6 flex items-center justify-center gap-4">
                <FutbolIcon className="h-8 w-8 invert-colors" />
                <p className="text-2xl font-bold font-headline">Fútbol</p>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
