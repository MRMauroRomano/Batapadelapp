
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
import { useUser, useFirestore, addDocumentNonBlocking } from "@/firebase";
import { useRouter } from "next/navigation";
import { collection, Timestamp } from "firebase/firestore";

const tournaments = [
    {
        id: "summer-open-2024",
        title: "Torneo de Verano",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-1"),
        price: 7000,
        startDate: new Date('2024-08-15T09:00:00'),
        location: "Complejo Bata Pádel"
    },
    {
        id: "amateur-cup-2024",
        title: "Copa Amateur",
        image: PlaceHolderImages.find((p) => p.id === "tournament-poster-2"),
        price: 5000,
        startDate: new Date('2024-09-01T09:00:00'),
        location: "Complejo Bata Pádel"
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
    const firestore = useFirestore();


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
        if (!selectedTournament || !user || !firestore) return;

        const registrationData = {
            tournamentId: selectedTournament.id,
            tournamentName: selectedTournament.title,
            userId: user.uid,
            registrationDate: Timestamp.now(),
            paymentProof: 'simulated_receipt_url', // Placeholder
            isVerified: false,
        };
        
        // Add to a general registrations collection
        addDocumentNonBlocking(collection(firestore, 'tournaments', selectedTournament.id, 'registrations'), registrationData);
        // Add to user's subcollection for easy querying
        addDocumentNonBlocking(collection(firestore, 'users', user.uid, 'tournamentRegistrations'), registrationData);

        toast({
            description: "Tu inscripción ha sido registrada.",
        });
        setRegistrationConfirmed(true);
    }

    return (
        <>
            <div className="p-4 sm:p-6 flex flex-col gap-8 items-center">
                <div className="text-center">
                    <h1 className="font-headline text-4xl font-bold tracking-tight">
                        Próximos Torneos
                    </h1>
                    <p className="text-muted-foreground mt-2 max-w-md">
                        Inscríbete y compite para ser el mejor.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
                    {tournaments.map((tournament) => (
                        <Card key={tournament.id} className="overflow-hidden group flex flex-col">
                            {tournament.image && (
                                <div className="relative h-80">
                                    <Image
                                        src={tournament.image.imageUrl}
                                        alt={tournament.image.description}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={tournament.image.imageHint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute bottom-0 p-4">
                                        <h3 className="text-white text-2xl font-bold font-headline">{tournament.title}</h3>
                                    </div>
                                </div>
                            )}
                            <CardContent className="p-6 flex flex-col flex-grow">
                                <p className="text-muted-foreground flex-grow">Demuestra tu nivel y compite por grandes premios. ¡No te quedes afuera!</p>
                                <Button className="w-full mt-4" onClick={() => handleRegisterClick(tournament)}>
                                    Inscribirme <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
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
                            <h2 className="font-headline text-2xl font-bold">¡Inscripción Exitosa!</h2>
                            <p className="text-muted-foreground mt-2 mb-6">Tu lugar en el "{selectedTournament.title}" ha sido registrado. ¡Mucha suerte!</p>
                            <Button variant="outline" className="w-full" onClick={handleCloseDialog}>
                                Cerrar
                            </Button>
                        </div>
                    ) : !showPayment ? (
                        <>
                            <DialogHeader>
                                <DialogTitle className="text-center font-headline text-2xl">Inscripción a Torneo</DialogTitle>
                            </DialogHeader>
                            <div className="py-4 text-center">
                                {selectedTournament && (
                                    <>
                                        <p className="text-lg font-bold mt-1">{selectedTournament.title}</p>
                                        <p className="text-muted-foreground mt-1">Valor de la inscripción: ${selectedTournament.price}</p>
                                    </>
                                )}
                            </div>
                            <DialogFooter>
                                <Button type="button" className="w-full" size="lg" onClick={handleConfirmRegistration}>
                                    Continuar al Pago <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </DialogFooter>
                        </>
                    ) : (
                         <ScrollArea className="max-h-[80vh] p-2">
                            <div className="flex flex-col items-center text-center px-4">
                                <h2 className="font-headline text-2xl font-bold">Confirma tu Inscripción</h2>
                                <p className="text-muted-foreground mt-2 mb-6">Realiza la transferencia y sube el comprobante para asegurar tu lugar.</p>
                            </div>

                             <Card className="bg-muted/50 p-6 mb-6">
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">Valor de la Inscripción</p>
                                    <p className="text-3xl font-bold text-primary">${selectedTournament?.price} ARS</p>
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
                                <Label htmlFor="receipt-upload">Subir Comprobante</Label>
                                <div className="flex w-full justify-center items-center">
                                    <Input id="receipt-upload" type="file" className="flex-grow" onChange={(e) => setReceipt(e.target.files ? e.target.files[0] : null)} />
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

    