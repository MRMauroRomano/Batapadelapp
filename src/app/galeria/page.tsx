
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

const galleryImages = [
    PlaceHolderImages.find((p) => p.id === "gallery-1"),
    PlaceHolderImages.find((p) => p.id === "gallery-2"),
    PlaceHolderImages.find((p) => p.id === "gallery-3"),
    PlaceHolderImages.find((p) => p.id === "gallery-4"),
    PlaceHolderImages.find((p) => p.id === "gallery-5"),
    PlaceHolderImages.find((p) => p.id === "gallery-6"),
    PlaceHolderImages.find((p) => p.id === "gallery-7"),
    PlaceHolderImages.find((p) => p.id === "gallery-8"),
].filter(Boolean) as (typeof PlaceHolderImages[number])[];


export default function GaleriaPage() {
    return (
        <div className="p-4 sm:p-6 flex flex-col gap-8 items-center">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight">
                    Galería del Complejo
                </h1>
                <p className="text-muted-foreground mt-2 max-w-lg">
                    Un vistazo a nuestras instalaciones, canchas y el ambiente que nos hace únicos.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 w-full max-w-7xl">
                {galleryImages.map((image) => (
                    <Card key={image.id} className="overflow-hidden group aspect-w-1 aspect-h-1">
                        <div className="relative w-full h-80">
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
