import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { TournamentDialog } from "./tournament-dialog";

// Mock Data
const tournaments = [
  {
    id: "1",
    name: "Torneo de Verano Open",
    date: "15-18 Agosto, 2024",
    category: "Categoría A y B",
    posterId: "tournament-poster-1",
  },
  {
    id: "2",
    name: "Copa Amateur Bata Pádel",
    date: "5-7 Septiembre, 2024",
    category: "Categoría C",
    posterId: "tournament-poster-2",
  },
  {
    id: "3",
    name: "Desafío Nocturno",
    date: "20-22 Septiembre, 2024",
    category: "Categoría Mixta",
    posterId: "padel-court",
  },
];

export default function TorneosPage() {
  return (
    <div className="p-4 sm:p-6 flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Torneos Disponibles
        </h1>
        <p className="text-muted-foreground mt-2">
          Inscríbete en nuestros próximos eventos y compite.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {tournaments.map((tournament) => {
          const poster = PlaceHolderImages.find((p) => p.id === tournament.posterId);
          return (
            <Card key={tournament.id} className="flex flex-col shadow-md rounded-lg overflow-hidden">
              {poster && (
                <div className="relative aspect-[16/10]">
                  <Image
                    src={poster.imageUrl}
                    alt={poster.description}
                    fill
                    className="object-cover"
                    data-ai-hint={poster.imageHint}
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline">{tournament.name}</CardTitle>
                <CardDescription>{tournament.date}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <Badge variant="secondary">{tournament.category}</Badge>
              </CardContent>
              <CardFooter>
                <TournamentDialog tournament={tournament} />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
