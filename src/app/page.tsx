import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Coffee, Car, AirVent, Users, MapPin, Orbit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function PadelIcon({className}: {className?: string}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className || "h-8 w-8 text-primary"}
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

function SoccerBall({className}: {className?: string}) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className || "h-8 w-8 text-primary"}
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a10 10 0 0 1 8.66 5H3.34A10 10 0 0 1 12 2z" fill="currentColor" />
            <path d="M20.66 7A10 10 0 0 1 17 19.39L7 4.61A10 10 0 0 1 20.66 7z" fill="currentColor" />
            <path d="M3.34 7a10 10 0 0 0 3.66 12.39L17 4.61A10 10 0 0 0 3.34 7z" fill="currentColor"/>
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
        icon: <SoccerBall />,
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
            <Card className="bg-card/80 border-border/60 shadow-lg rounded-xl flex flex-col items-center justify-center p-12 text-center h-full">
              <PadelIcon className="h-16 w-16 text-primary mb-4" />
              <h3 className="font-headline text-4xl font-bold text-primary">BATA PÁDEL</h3>
            </Card>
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
            <PadelIcon className="h-6 w-6 text-foreground" />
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

    