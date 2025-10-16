
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Coffee, Car, AirVent, Users, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/app-shell";

function PadelRacketIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className || "h-6 w-6"}
    >
      <path d="M14.782 5.343a6.002 6.002 0 0 0-8.484 0l-1.06 1.06 8.484 8.485 1.06-1.06a6 6 0 0 0 0-8.485Z" />
      <path d="m11.293 8.832 3.535-3.535" />
      <path d="M12 15.314 5.929 9.243" />
      <path d="m15.313 12-6.07-6.07" />
      <path d="M5.929 14.828 3.536 12.435l-1.414 1.414 2.393 2.393" />
      <path d="m8.828 17.728 2.393-2.393-1.414-1.414-2.393 2.393" />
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
        icon: <PadelRacketIcon className="h-6 w-6 text-primary" />,
        title: "Pádel",
        description: "Reserva nuestras canchas de pádel de última generación."
    },
    {
        icon: <PadelBallIcon className="h-6 w-6 text-primary" />,
        title: "Fútbol",
        description: "Disfruta de un partido de fútbol 5 en césped sintético de alta calidad."
    },
    {
        icon: <Trophy className="h-6 w-6 text-primary"/>,
        title: "Torneos",
        description: "Próximamente"
    },
    {
        icon: <Coffee className="h-6 w-6 text-primary"/>,
        title: "Bar y Cafetería",
        description: "Relájate después del partido con bebidas y snacks."
    },
    {
        icon: <Car className="h-6 w-6 text-primary"/>,
        title: "Estacionamiento",
        description: "Amplio estacionamiento privado y seguro para tu comodidad."
    },
    {
        icon: <AirVent className="h-6 w-6 text-primary"/>,
        title: "Ambiente Climatizado",
        description: "Instalaciones completamente climatizadas para tu confort."
    }
]

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-background");
  const locationImage = PlaceHolderImages.find((p) => p.id === "location-image");


  return (
    <div className="flex flex-col flex-1">
      <section className="relative h-[85vh] flex-1 bg-background">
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
        <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-primary-foreground px-4 pb-12" style={{paddingTop: '200px'}}>
          <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-white" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
            BATA PÁDEL
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90" style={{textShadow: '0 1px 3px rgba(0,0,0,0.4)'}}>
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

      <Container>
        <section className="py-16 sm:py-24 bg-background">
            <div className="px-4">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Nuestras Instalaciones</h2>
                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                        Contamos con todo lo necesario para que disfrutes al máximo tu experiencia deportiva.
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
                    {facilities.map((facility, index) => (
                        <Card key={index} className="flex flex-col items-center text-center p-4 shadow-lg rounded-xl transition-transform transform hover:-translate-y-1 bg-card">
                          <div className="bg-primary/10 p-3 rounded-full mb-3">
                            {facility.icon}
                          </div>
                          <h3 className="text-md font-bold mb-1 text-white">{facility.title}</h3>
                          <p className="text-muted-foreground text-xs flex-grow">{facility.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      </Container>
      
      <Container>
        <section className="py-16 sm:py-24 bg-card">
          <div className="px-4">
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
      </Container>
      
      <Container>
        <section className="py-16 sm:py-24 bg-background">
          <div className="px-4">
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
      </Container>

      <footer className="bg-card border-t border-border/60">
        <div className="w-full mx-auto p-4 md:py-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <PadelRacketIcon className="h-6 w-6 text-foreground" />
                <span className="font-headline text-lg font-semibold text-foreground">BATA PÁDEL</span>
            </div>
            <span className="text-sm text-muted-foreground text-center">&copy; {new Date().getFullYear()} Bata Pádel. Todos los derechos reservados.</span>
            <div className="flex items-center gap-6 text-sm">
                <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
                <Link href="#" className="hover:text-primary transition-colors">Políticas de Cancelación</Link>
            </div>
        </div>
      </footer>
    </div>
  );
}
