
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
                        Torneos
                    </h1>
                    <p className="text-muted-foreground mt-2 max-w-md">
                        Esta sección no está habilitada.
                    </p>
                </div>
            </div>
        </>
    );
}
