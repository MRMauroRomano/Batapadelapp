import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CourtReservationClient from "../court-reservation-client";

export default function ReservarPage() {
  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Reserva de Canchas
        </h1>
        <p className="text-muted-foreground mt-2">
          Selecciona un deporte, elige una fecha y reserva tu cancha.
        </p>
      </div>

      <Tabs defaultValue="padel" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-sm mx-auto md:mx-0">
          <TabsTrigger value="padel">Pádel</TabsTrigger>
          <TabsTrigger value="futbol">Fútbol</TabsTrigger>
        </TabsList>
        <TabsContent value="padel">
          <CourtReservationClient sport="padel" />
        </TabsContent>
        <TabsContent value="futbol">
          <CourtReservationClient sport="futbol" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
