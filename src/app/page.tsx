import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const heroImage = PlaceHolderImages.find((p) => p.id === "hero-background");

  return (
    <div className="flex flex-col flex-1">
      <div className="relative flex-1">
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
      </div>
    </div>
  );
}
