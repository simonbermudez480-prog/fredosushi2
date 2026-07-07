"use client";

import { Clock, MapPin, Phone, Car, Navigation } from "lucide-react";

const HOURS = [
  { day: "Lunes", time: "Cerrado", closed: true },
  { day: "Martes — Jueves", time: "5:00 pm — 12:00 am" },
  { day: "Viernes — Sábado", time: "5:00 pm — 2:00 am" },
  { day: "Domingo", time: "1:00 pm — 10:00 pm" },
];

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="relative py-24 sm:py-32 bg-card/40 overflow-hidden"
    >
      {/* Top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      {/* Background ornament */}
      <div className="pointer-events-none absolute -left-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-amber-700/8 blur-[120px]" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/40" />
            <span className="text-xs uppercase tracking-[0.4em] text-primary/80">
              Dónde encontrarnos
            </span>
            <span className="h-px w-8 bg-primary/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
            En el corazón de <span className="text-gold-gradient">Caracas</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-foreground/65 leading-relaxed">
            A dos pasos de las zonas más vivas de la ciudad. Fácil de llegar,
            difícil de irse.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Map */}
          <div className="relative rounded-2xl overflow-hidden border border-primary/15 bg-background group min-h-[400px] lg:min-h-[520px]">
            {/* Embedded map (Google Maps iframe — real, uses Fredo Sushi coords) */}
            <iframe
              title="Ubicación de Fredo Sushi en Caracas"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-66.8268%2C10.4785%2C-66.8170%2C10.4815&layer=mapnik&marker=10.4800%2C-66.8219"
              className="absolute inset-0 w-full h-full"
              style={{
                border: 0,
                filter: "grayscale(0.4) brightness(0.55) contrast(1.1)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Color overlay to integrate with brand */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/70 via-transparent to-primary/8 mix-blend-multiply" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-primary/15 rounded-2xl" />

            {/* Floating pin label */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-xs rounded-xl bg-background/85 backdrop-blur-xl border border-primary/25 p-4 shadow-2xl">
              <div className="flex items-start gap-3">
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/15 border border-primary/30 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-foreground">
                    Fredo Sushi
                  </p>
                  <p className="text-xs text-foreground/70 leading-relaxed mt-0.5">
                    Av. Principal de Las Mercedes, Caracas 1060, Miranda
                  </p>
                  <a
                    href="https://www.google.com/maps/place/Fredo+Sushi/@10.4799183,-66.8244583,17z"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-[11px] uppercase tracking-[0.15em] text-primary hover:text-primary/80 transition-colors"
                  >
                    <Navigation className="h-3 w-3" />
                    Cómo llegar
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Hours + contact */}
          <div className="flex flex-col gap-6">
            {/* Hours card */}
            <div className="rounded-2xl border border-primary/15 bg-background/60 backdrop-blur-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/15 border border-primary/30">
                  <Clock className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Horario de atención
                  </h3>
                  <p className="text-xs uppercase tracking-[0.15em] text-foreground/50 mt-0.5">
                    Hora local de Caracas · GMT-4
                  </p>
                </div>
              </div>
              <ul className="divide-y divide-primary/8">
                {HOURS.map((row) => (
                  <li
                    key={row.day}
                    className="flex items-center justify-between py-3"
                  >
                    <span className="text-sm text-foreground/75">{row.day}</span>
                    <span
                      className={
                        row.closed
                          ? "text-sm text-foreground/40 italic"
                          : "text-sm font-medium text-foreground"
                      }
                    >
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-4 border-t border-primary/10 flex items-start gap-2 text-xs text-foreground/55">
                <Car className="h-4 w-4 text-primary/70 mt-0.5 flex-shrink-0" />
                <span>
                  Estacionamiento con valet disponible jueves a domingo a partir
                  de las 6:00 pm. Sujeto a disponibilidad.
                </span>
              </div>
            </div>

            {/* Contact card */}
            <div className="rounded-2xl border border-primary/15 bg-background/60 backdrop-blur-sm p-6 sm:p-8 flex-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/15 border border-primary/30">
                  <Phone className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Reservas y eventos
                  </h3>
                  <p className="text-xs uppercase tracking-[0.15em] text-foreground/50 mt-0.5">
                    Atención personalizada
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <a
                  href="tel:+582129550000"
                  className="group flex items-center justify-between rounded-lg border border-primary/10 bg-card/40 px-4 py-3 hover:border-primary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/70">Teléfono</span>
                  <span className="font-serif text-base text-primary group-hover:underline">
                    +58 212 955 0000
                  </span>
                </a>
                <a
                  href="https://wa.me/584121234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-primary/10 bg-card/40 px-4 py-3 hover:border-primary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/70">WhatsApp</span>
                  <span className="font-serif text-base text-primary group-hover:underline">
                    +58 412 123 4567
                  </span>
                </a>
                <a
                  href="mailto:hola@fredosushi.com"
                  className="group flex items-center justify-between rounded-lg border border-primary/10 bg-card/40 px-4 py-3 hover:border-primary/40 transition-colors"
                >
                  <span className="text-sm text-foreground/70">Correo</span>
                  <span className="font-serif text-base text-primary group-hover:underline">
                    hola@fredosushi.com
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
