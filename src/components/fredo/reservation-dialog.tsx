"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Users, User, Phone, Check } from "lucide-react";

interface ReservationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const TIME_SLOTS = [
  "1:00 pm",
  "2:00 pm",
  "5:30 pm",
  "6:30 pm",
  "7:30 pm",
  "8:30 pm",
  "9:30 pm",
  "10:30 pm",
];

const PARTY_SIZES = ["1", "2", "3", "4", "5", "6", "7+"];

export function ReservationDialog({
  open,
  onOpenChange,
}: ReservationDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    party: "",
  });

  const handleField =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulated submission — in production this hits an API route.
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onOpenChange(false);
      setForm({ name: "", phone: "", date: "", time: "", party: "" });
    }, 2500);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-card border-primary/30 rounded-2xl overflow-hidden">
        {/* Decorative top line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

        {submitted ? (
          <div className="py-12 text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/15 border border-primary/40 mb-5">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="font-serif text-2xl font-semibold text-foreground">
              ¡Reserva recibida!
            </DialogTitle>
            <DialogDescription className="mt-3 text-sm text-foreground/65 leading-relaxed">
              Te contactaremos por WhatsApp en los próximos minutos para
              confirmar tu mesa en Fredo Sushi. Gracias por elegirnos.
            </DialogDescription>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-px w-6 bg-primary/50" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary/80">
                  Reservas
                </span>
              </div>
              <DialogTitle className="font-serif text-2xl font-bold text-foreground">
                Reserva tu mesa
              </DialogTitle>
              <DialogDescription className="text-sm text-foreground/60">
                Completa tus datos y te confirmamos por WhatsApp en minutos.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-5">
              {/* Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-xs uppercase tracking-[0.15em] text-foreground/70"
                >
                  Nombre
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/60" />
                  <Input
                    id="name"
                    required
                    value={form.name}
                    onChange={handleField("name")}
                    placeholder="Tu nombre completo"
                    className="pl-10 bg-background/60 border-primary/20 focus-visible:border-primary focus-visible:ring-primary/30"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="phone"
                  className="text-xs uppercase tracking-[0.15em] text-foreground/70"
                >
                  Teléfono
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/60" />
                  <Input
                    id="phone"
                    required
                    type="tel"
                    value={form.phone}
                    onChange={handleField("phone")}
                    placeholder="+58 412 000 0000"
                    className="pl-10 bg-background/60 border-primary/20 focus-visible:border-primary focus-visible:ring-primary/30"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="date"
                  className="text-xs uppercase tracking-[0.15em] text-foreground/70"
                >
                  Fecha
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/60 pointer-events-none" />
                  <Input
                    id="date"
                    required
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={handleField("date")}
                    className="pl-10 bg-background/60 border-primary/20 focus-visible:border-primary focus-visible:ring-primary/30 [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Time + party */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="time"
                    className="text-xs uppercase tracking-[0.15em] text-foreground/70"
                  >
                    Hora
                  </Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/60 pointer-events-none" />
                    <select
                      id="time"
                      required
                      value={form.time}
                      onChange={handleField("time")}
                      className="w-full pl-10 pr-3 py-2 rounded-md bg-background/60 border border-primary/20 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 appearance-none"
                    >
                      <option value="">Elegir</option>
                      {TIME_SLOTS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="party"
                    className="text-xs uppercase tracking-[0.15em] text-foreground/70"
                  >
                    Personas
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/60 pointer-events-none" />
                    <select
                      id="party"
                      required
                      value={form.party}
                      onChange={handleField("party")}
                      className="w-full pl-10 pr-3 py-2 rounded-md bg-background/60 border border-primary/20 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 appearance-none"
                    >
                      <option value="">N°</option>
                      {PARTY_SIZES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="submit"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full uppercase tracking-[0.15em] text-sm py-6"
              >
                Confirmar reserva
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
