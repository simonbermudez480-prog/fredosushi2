"use client";

import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

interface FooterProps {
  onReserveClick: () => void;
}

export function Footer({ onReserveClick }: FooterProps) {
  return (
    <footer
      id="contacto"
      className="relative mt-auto bg-background border-t border-primary/15 overflow-hidden"
    >
      {/* Top glow line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[800px] rounded-full bg-primary/8 blur-[120px]" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold">
                <span className="text-gold-gradient">Fredo</span>
                <span className="font-light italic text-foreground/90"> Sushi</span>
              </span>
            </div>
            <div className="mt-2 h-px w-24 bg-gradient-to-r from-primary/60 to-transparent" />
            <p className="mt-5 text-sm text-foreground/60 leading-relaxed max-w-md">
              Cocina japonesa de autor hecha en Caracas. Rolls firma, bar de
              coctelería y una noche que se queda contigo. Reserva tu mesa y
              déjanos consentirte.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/fredosushi/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Fredo Sushi"
                className="group flex items-center justify-center h-11 w-11 rounded-full border border-primary/25 text-foreground/70 hover:text-primary-foreground hover:bg-primary hover:border-primary transition-all duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Fredo Sushi"
                className="group flex items-center justify-center h-11 w-11 rounded-full border border-primary/25 text-foreground/70 hover:text-primary-foreground hover:bg-primary hover:border-primary transition-all duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/584121234567"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de Fredo Sushi"
                className="group flex items-center justify-center h-11 w-11 rounded-full border border-primary/25 text-foreground/70 hover:text-primary-foreground hover:bg-primary hover:border-primary transition-all duration-300"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.464 3.488" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-primary/90 mb-5">
              Contacto
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary/70 mt-0.5 flex-shrink-0" />
                <span className="text-foreground/70 leading-relaxed">
                  Av. Principal de Las Mercedes
                  <br />
                  Caracas 1060, Miranda
                </span>
              </li>
              <li>
                <a
                  href="tel:+582129550000"
                  className="flex items-center gap-3 text-foreground/70 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary/70 flex-shrink-0" />
                  +58 212 955 0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hola@fredosushi.com"
                  className="flex items-center gap-3 text-foreground/70 hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary/70 flex-shrink-0" />
                  hola@fredosushi.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-primary/90 mb-5">
              Horario
            </h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>Lun — Cerrado</li>
              <li>Mar — Jue · 5pm–12am</li>
              <li>Vie — Sáb · 5pm–2am</li>
              <li>Dom · 1pm–10pm</li>
            </ul>
            <div className="mt-4 flex items-center gap-2 text-xs text-foreground/45">
              <Clock className="h-3.5 w-3.5 text-primary/60" />
              <span>Caracas · GMT-4</span>
            </div>
          </div>

          {/* CTA */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-primary/90 mb-5">
              Reservar
            </h3>
            <p className="text-sm text-foreground/65 mb-4 leading-relaxed">
              Asegura tu mesa para esta semana. Cupos limitados por noche.
            </p>
            <button
              onClick={onReserveClick}
              className="group relative w-full overflow-hidden rounded-full bg-primary px-6 py-3 text-sm uppercase tracking-[0.18em] font-medium text-primary-foreground transition-all duration-300 hover:shadow-[0_0_30px_-5px_oklch(0.82_0.13_82_/_0.6)]"
            >
              <span className="relative z-10">Reservar ahora</span>
              <span className="absolute inset-0 bg-gradient-to-r from-amber-300/0 via-amber-100/40 to-amber-300/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/45">
          <p>
            © {new Date().getFullYear()} Fredo Sushi · Caracas, Venezuela.
            Todos los derechos reservados.
          </p>
          <p className="italic">
            Hecho con disciplina japonesa y sazón caraqueña.
          </p>
        </div>
      </div>
    </footer>
  );
}
