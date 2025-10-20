
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Coffee, Car, AirVent, Users, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/app-shell";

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

const facilities = [
    {
        icon: <PadelRacketIcon className="h-6 w-6 invert-colors" />,
        title: "Pádel",
        description: "Reserva nuestras canchas de pádel de última generación."
    },
    {
        icon: <FutbolIcon className="h-6 w-6 invert-colors" />,
        title: "Fútbol",
        description: "Disfruta de un partido de fútbol 5 en césped sintético de alta calidad."
    },
    {
        icon: <Trophy className="h-6 w-6 text-white"/>,
        title: "Torneos",
        description: "Inscríbete y compite en nuestros torneos para todos los niveles."
    },
    {
        icon: <Coffee className="h-6 w-6 text-white"/>,
        title: "Bar y Cafetería",
        description: "Relájate después del partido con bebidas y snacks."
    },
    {
        icon: <Car className="h-6 w-6 text-white"/>,
        title: "Estacionamiento",
        description: "Amplio estacionamiento privado y seguro para tu comodidad."
    },
    {
        icon: <AirVent className="h-6 w-6 text-white"/>,
        title: "Ambiente Climatizado",
        description: "Instalaciones completamente climatizadas para tu confort."
    }
]

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-background");


  return (
    <div className="flex flex-col flex-1">
      <section className="relative h-[85vh] flex-1 bg-background">
        {heroImage && (
          <Image
            src="https://img.freepik.com/fotos-premium/enfoque-selectivo-cuatro-pelotas-padel-cancha-padel-azul-cerca-red-concepto-deportes-raqueta_665346-48776.jpg"
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground px-4 pb-12 pt-20">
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
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                    {facilities.map((facility, index) => (
                        <Card key={index} className="flex flex-col items-center text-center p-4 shadow-lg rounded-xl transition-transform transform hover:-translate-y-1 bg-card">
                          <div className="bg-primary p-3 rounded-full mb-3">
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
                  <PadelRacketIcon className="h-16 w-16 mb-4 invert-colors" />
                  <h3 className="font-headline text-4xl font-bold text-white">BATA PÁDEL</h3>
                </Card>
              </div>
              <div className="text-center lg:text-left">
                <div className="inline-block p-3 rounded-full bg-primary/10 mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Quiénes Somos</h2>
                <p className="text-muted-foreground mt-4 max-w-xl mx-auto lg:mx-0">
                  Somos un club apasionado por el deporte, dedicado a ofrecer las mejores instalaciones y un ambiente amigable para todos nuestros miembros. Nuestra misión es fomentar la comunidad y el amor por el pádel y el fútbol.
                </p>
                <Button asChild className="mt-6">
                  <Link href="/login">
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
                      <MapPin className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">¿Dónde Encontrarnos?</h2>
                    <p className="text-muted-foreground mt-4 max-w-xl mx-auto lg:mx-0">
                      Estamos ubicados en Luque, Córdoba, con fácil acceso y estacionamiento.
                    </p>
                    <div className="mt-6 flex items-center justify-center lg:justify-start gap-3">
                      <MapPin className="h-5 w-5 text-white" />
                      <span className="font-medium">Los Inmigrantes - Tomas Cuello, Luque, Córdoba</span>
                    </div>
                    <Button asChild variant="outline" className="mt-6">
                      <Link href="https://www.google.com/maps/search/?api=1&query=-31.654506109376207,-63.336864933513" target="_blank" rel="noopener noreferrer">
                        Ver Ubicación <MapPin className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
              </div>
              <div className="order-1 lg:order-2 h-80 relative">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.404533039644!2d-63.3394398243981!3d-31.65450117427926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95cda8118b671a93%3A0xf5103c80a424e6a!2sBata%20Padel!5e0!3m2!1sen!2sar!4v1760813958043!5m2!1sen!2sar" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl shadow-lg"
                 ></iframe>
              </div>
            </div>
          </div>
        </section>
      </Container>

      <footer className="bg-card/95 border-t border-border/60">
        <div className="w-full mx-auto p-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <PadelRacketIcon className="h-6 w-6 text-foreground invert-colors" />
                <span className="font-headline text-lg font-semibold text-foreground">BATA PÁDEL</span>
            </div>
            <span className="text-sm text-muted-foreground text-center md:order-2 order-last">&copy; {new Date().getFullYear()} Bata Pádel. Todos los derechos reservados.</span>
            <div className="flex items-center gap-6 text-sm">
                <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
                <Link href="#" className="hover:text-primary transition-colors">Políticas de Cancelación</Link>
            </div>
        </div>
      </footer>
    </div>
  );
}
