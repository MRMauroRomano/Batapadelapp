import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Coffee, Car, AirVent, Users, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function PadelRacketIcon({className}: {className?: string}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className || "h-8 w-8 text-primary"}
    >
      <path d="M12.29 18.71l-2.02 2.02" />
      <path d="M14.31 16.69l-2.02 2.02" />
      <path d="M16.33 14.67l-2.02 2.02" />
      <path d="M18.35 12.65l-2.02 2.02" />
      <path d="M20.37 10.63l-2.02 2.02" />
      <path d="M18.83 5.17a4.95 4.95 0 0 0-7 0" />
      <path d="M11.83 12.17a4.95 4.95 0 0 0 7 0" />
      <path d="M10.12 13.88 2.5 21.5" />
      <path d="M14.5 9.5 9.5 14.5" />
    </svg>
  );
}

function PadelBallIcon({className}: {className?: string}) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className || "h-8 w-8 text-primary"}
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M4.2 16.8c3.3-3.3 8.3-3.3 11.6 0" />
        <path d="M19.8 7.2c-3.3 3.3-8.3 3.3-11.6 0" />
      </svg>
    )
}

const facilities = [
    {
        icon: <PadelRacketIcon />,
        title: "Pádel",
        description: "Reserva nuestras canchas de pádel de última generación. Perfectas para partidos amistosos o competitivos."
    },
    {
        icon: <PadelBallIcon />,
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
  const locationImage = PlaceHolderImages.find((p) => p.id === "location-image");


  return (
    <div className="flex flex-col flex-1">
      <section className="relative h-[60vh] flex-1 bg-background">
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
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground px-4">
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-white" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
            BATA PÁDEL
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90" style={{textShadow: '0 1px 3px rgba(0,0,0,0.4)'}}>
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

      <section className="py-16 sm:py-24 bg-card">
          <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                  <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Nuestras Instalaciones</h2>
                  <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                      Contamos con todo lo necesario para que disfrutes al máximo tu experiencia deportiva.
                  </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {facilities.map((facility, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full flex-shrink-0">
                          {facility.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-1">{facility.title}</h3>
                          <p className="text-muted-foreground text-sm">{facility.description}</p>
                        </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>
      
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Card className="bg-card/80 border-border/60 shadow-lg rounded-xl flex flex-col items-center justify-center p-12 text-center h-full max-w-md">
                <PadelRacketIcon className="h-16 w-16 text-primary mb-4" />
                <h3 className="font-headline text-4xl font-bold text-primary">BATA PÁDEL</h3>
              </Card>
            </div>
            <div className="text-center lg:text-left">
              <div className="inline-block p-3 rounded-full bg-primary/10 mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Quiénes Somos</h2>
              <p className="text-muted-foreground mt-4 max-w-xl mx-auto lg:mx-0">
                Somos un club apasionado por el deporte, dedicado a ofrecer las mejores instalaciones y un ambiente amigable para todos nuestros miembros. Nuestra misión es fomentar la comunidad y el amor por el pádel y el fútbol.
              </p>
              <Button asChild className="mt-6">
                <Link href="#">
                  Únete a Nosotros <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
                 <div className="text-center lg:text-left">
                  <div className="inline-block p-3 rounded-full bg-primary/10 mb-4">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">¿Dónde Encontrarnos?</h2>
                  <p className="text-muted-foreground mt-4 max-w-xl mx-auto lg:mx-0">
                    Estamos ubicados en Luque, Córdoba, con fácil acceso y estacionamiento.
                  </p>
                  <div className="mt-6 flex items-center justify-center lg:justify-start gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-medium">Los Inmigrantes - Tomas Cuello, Luque, Córdoba</span>
                  </div>
                  <Button asChild variant="outline" className="mt-6">
                    <Link href="#">
                      Ver Ubicación <MapPin className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
            </div>
            <div className="order-1 lg:order-2 h-80 relative">
               {locationImage && (
                <Image 
                  src={locationImage.imageUrl}
                  alt={locationImage.description}
                  fill
                  className="object-cover rounded-xl shadow-lg"
                  data-ai-hint={locationImage.imageHint}
                />
               )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-background border-t border-border/60 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex justify-center items-center gap-2 mb-4">
            <PadelRacketIcon className="h-6 w-6 text-foreground" />
            <span className="font-headline text-lg font-semibold text-foreground">BATA PÁDEL</span>
          </div>
          <div className="flex justify-center items-center gap-6 mb-4 text-sm">
              <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
              <Link href="#" className="hover:text-primary transition-colors">Políticas de Cancelación</Link>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} Bata Pádel. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
