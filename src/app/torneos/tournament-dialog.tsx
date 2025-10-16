"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock type
type Tournament = {
  id: string;
  name: string;
  date: string;
  category: string;
  posterId: string;
}

export function TournamentDialog({ tournament }: { tournament: Tournament }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">Inscribirse</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Inscripción a {tournament.name}</DialogTitle>
          <DialogDescription>
            Completa los datos para finalizar tu inscripción. El costo de inscripción es de $25.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="horario" className="text-right">
              Horario
            </Label>
            <Select>
              <SelectTrigger id="horario" className="col-span-3">
                <SelectValue placeholder="Selecciona tu preferencia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Mañana (09:00 - 12:00)</SelectItem>
                <SelectItem value="afternoon">Tarde (14:00 - 18:00)</SelectItem>
                <SelectItem value="evening">Noche (19:00 - 22:00)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="payment" className="text-right">
              Comprobante
            </Label>
            <Input id="payment" type="file" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancelar
            </Button>
          </DialogClose>
          <Button type="submit">Confirmar Inscripción</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
