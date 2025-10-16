import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Coffee, Car, AirVent, LifeBuoy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function PadelIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8 text-primary"
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
      />
      <path
        d="M13.54 15.82c-1.33 1.13-3.26 1.04-4.46-.22-.96-1.01-.96-2.61 0-3.62l4.46-4.7c.39-.39 1.02-.39 1.41 0s.39 1.02 0 1.41l-4.46 4.7c-.19.2-.19.51 0 .71.39.39 1.02.39 1.41 0l3.05-3.05c.39-.39 1.02-.39 1.41 0s.39 1.02 0 1.41l-3.05 3.05c-.68.68-1.78.75-2.53.18z"
      />
    </svg>
  );
}

function FutbolIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8 text-primary"
        >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
            <path d="m15.6 15.6-2.4-2.4-1.2 1.2-1.2-1.2-2.4 2.4" />
            <path d="M8.4 15.6l2.4-2.4 1.2 1.2 1.2-1.2 2.4 2.4" />
            <path d="m12 12-1.2-1.2L12 9.6l1.2 1.2L12 12z" />
            <path d="M8.4 8.4l2.4 2.4 1.2-1.2 1.2 1.2 2.4-2.4" />
            <path d="m15.6 8.4-2.4 2.4-1.2-1.2-1.2 1.2-2.4-2.4" />
        </svg>
    )
}

const facilities = [
    {
        icon: <PadelIcon />,
        title: "Pádel",
        description: "Reserva nuestras canchas de pádel de última generación. Perfectas para partidos amistosos o competitivos."
    },
    {
        icon: <FutbolIcon />,
        title: "Fútbol",
        description: "Disfruta de un partido de fútbol 5 en nuestras canchas de césped sintético de alta calidad."
    },
    {
        icon: <Trophy className="h-8 w-8 text-primary"/>,
        title: "Torneos",
        description: "Próximamente"
    },
    {
        icon: <Coffee className="h-8 w-8 text-primary"/>,
        title: "Bar y Cafetería",
        description: "Relájate después del partido en nuestro bar con una amplia variedad de bebidas y snacks."
    },
    {
        icon: <Car className="h-8 w-8 text-primary"/>,
        title: "Estacionamiento",
        description: "Contamos con un amplio estacionamiento privado y seguro para tu comodidad."
    },
    {
        icon: <AirVent className="h-8 w-8 text-primary"/>,
        title: "Ambiente Climatizado",
        description: "Nuestras instalaciones están completamente climatizadas para tu confort en cualquier época del año."
    }
]

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-background");

  return (
    <div className="flex flex-col flex-1">
      <section className="relative h-[60vh] flex-1">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground px-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter">
            BATA PÁDEL
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Tu lugar para jugar, competir y disfrutar del deporte. Reserva tu
            cancha de pádel o fútbol de forma fácil y rápida.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/reservar">
              Reservar Cancha
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Nuestras Instalaciones</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Todo lo que necesitas para una experiencia deportiva completa.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <Card key={index} className="bg-card/80 border-border/60 shadow-lg rounded-xl flex flex-col items-start p-6 text-left">
                <div className="mb-4">
                  {facility.icon}
                </div>
                <CardHeader className="p-0 mb-2">
                  <CardTitle className="font-headline text-xl">{facility.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-muted-foreground text-sm">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
