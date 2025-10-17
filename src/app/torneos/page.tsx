
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

const tournaments = [
    {
        id: 1,
        title: "Torneo de Verano",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-1"),
    },
    {
        id: 2,
        title: "Copa Amateur",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-2"),
    },
];

export default function TorneosPage() {
    return (
        <div className="p-4 sm:p-6 flex flex-col gap-8 items-center">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Torneos Disponibles
                </h1>
                <p className="text-muted-foreground mt-2 max-w-md">
                    Inscríbete en nuestros próximos torneos y demuestra tu nivel.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
                {tournaments.map((tournament) => (
                    <Card key={tournament.id} className="overflow-hidden group">
                        {tournament.image && (
                            <div className="relative h-96">
                                <Image
                                    src={tournament.image.imageUrl}
                                    alt={tournament.image.description}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    data-ai-hint={tournament.image.imageHint}
                                />
                            </div>
                        )}
                        <CardContent className="p-6 bg-card">
                            <div className="flex items-center justify-between">
                                <p className="text-xl font-bold font-headline">{tournament.title}</p>
                                <Button>
                                    Inscribirse <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
