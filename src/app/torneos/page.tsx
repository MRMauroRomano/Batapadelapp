
"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, Upload, CheckCircle, Clipboard } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";

const tournaments = [
    {
        id: 1,
        title: "Torneo de Verano",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-1"),
        price: 7000,
    },
    {
        id: 2,
        title: "Copa Amateur",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-2"),
        price: 5000,
    },
];

type Tournament = typeof tournaments[number];


const TransferData = ({ label, value }: { label: string, value: string }) => {
    const { toast } = useToast();

    const copyToClipboard = () => {
        navigator.clipboard.writeText(value);
        toast({
            title: "Copiado!",
            description: `${label} copiado al portapapeles.`,
        })
    };

    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-mono font-semibold">{value}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Clipboard className="h-4 w-4" />
            </Button>
        </div>
    )
}

export default function TorneosPage() {
    const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
    const [showPayment, setShowPayment] = useState(false);
    const [registrationConfirmed, setRegistrationConfirmed] = useState(false);
    const [receipt, setReceipt] = useState<File | null>(null);
    const { toast } = useToast();
    const { user, isUserLoading } = useUser();
    const router = useRouter();


    const handleRegisterClick = (tournament: Tournament) => {
        if (!user && !isUserLoading) {
            router.push('/login?redirect=/torneos');
            return;
        }
        setSelectedTournament(tournament);
        setShowPayment(false);
        setRegistrationConfirmed(false);
        setReceipt(null);
    };

    const handleCloseDialog = () => {
        setSelectedTournament(null);
        setShowPayment(false);
        setReceipt(null);
        setRegistrationConfirmed(false);
    }

    const handleConfirmRegistration = () => {
        setShowPayment(true);
    }

    const handleFinalize = () => {
        toast({
            description: "Tu inscripción ha sido registrada. (Demo)",
        });
        setRegistrationConfirmed(true);
    }

    return (
        <>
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
                                    <Button onClick={() => handleRegisterClick(tournament)}>
                                        Inscribirse <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            
            <Dialog open={!!selectedTournament} onOpenChange={(isOpen) => !isOpen && handleCloseDialog()}>
            <DialogContent className="sm:max-w-lg">
                {registrationConfirmed && selectedTournament ? (
                    <div className="flex flex-col items-center text-center p-4">
                        <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                        <h2 className="font-headline text-2xl font-bold">¡Inscripción Confirmada! (Demo)</h2>
                        <p className="text-muted-foreground mt-2 mb-6">Tu inscripción para el {selectedTournament.title} ha sido registrada. ¡Nos vemos en la cancha!</p>
                        <Button variant="outline" className="w-full" onClick={handleCloseDialog}>
                           Cerrar
                        </Button>
                    </div>
                ) : !showPayment ? (
                    <>
                        <DialogHeader>
                        <DialogTitle className="text-center font-headline text-2xl">Confirmar Inscripción</DialogTitle>
                        </DialogHeader>
                        <div className="py-4 text-center">
                            {selectedTournament && (
                                <>
                                <p className="text-lg font-bold mt-1">{selectedTournament.title}</p>
                                <p className="text-muted-foreground mt-1">Precio de Inscripción: ${selectedTournament.price} ARS</p>
                                </>
                            )}
                        </div>
                        <DialogFooter>
                            <Button type="button" className="w-full" size="lg" onClick={handleConfirmRegistration}>
                                Proceder al Pago <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </DialogFooter>
                    </>
                ) : (
                    <ScrollArea className="max-h-[80vh] p-2">
                        <div className="flex flex-col items-center text-center px-4">
                            <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                            <h2 className="font-headline text-2xl font-bold">Confirma tu Inscripción</h2>
                            <p className="text-muted-foreground mt-2 mb-6">Para finalizar, realiza la transferencia y sube el comprobante.</p>
                        </div>

                        <Card className="bg-muted/50 p-6 mb-6">
                            <div className="text-center">
                                <p className="text-sm text-muted-foreground">Valor de la Inscripción</p>
                                <p className="text-3xl font-bold text-primary">{selectedTournament?.price} ARS</p>
                            </div>
                        </Card>
                        
                        <Card className="p-6 mb-6">
                            <h3 className="font-headline text-lg font-semibold mb-4">Datos para la Transferencia</h3>
                            <div className="space-y-4">
                                <TransferData label="Banco" value="Mercado Pago" />
                                <TransferData label="CVU" value="0000003100043930426041" />
                                <TransferData label="Alias" value="batapadel.mp" />
                                <TransferData label="Nombre" value="Adrian Alberto Perrone" />
                            </div>
                        </Card>

                        <div className="grid w-full max-w-sm items-center gap-1.5 mb-6 px-4">
                            <Label htmlFor="receipt-tournament">Subir Comprobante</Label>
                            <div className="flex w-full justify-center items-center">
                                <Input id="receipt-tournament" type="file" className="flex-grow" onChange={(e) => setReceipt(e.target.files ? e.target.files[0] : null)} />
                                <Button type="submit" size="icon" variant="outline" className="ml-2">
                                    <Upload className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="px-4">
                            <Button type="button" className="w-full" size="lg" onClick={handleFinalize} disabled={!receipt}>
                                Finalizar Inscripción
                            </Button>
                        </div>
                    </ScrollArea>
                )}
            </DialogContent>
        </Dialog>
        </>
    );
}
