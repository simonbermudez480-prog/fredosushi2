"use client";

import { ChevronDown, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
  onReserveClick: () => void;
}

export function Hero({ onReserveClick }: HeroProps) {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Background image with ken-burns */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=2400&q=80"
          alt="Sushi de autor servido en barra iluminada con luz cálida"
          className="h-full w-full object-cover animate-ken-burns"
          fetchPriority="high"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/55 to-background/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-transparent to-background/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.07_0.008_70/0.6)_100%)]" />
      </div>

      {/* Decorative glow orbs */}
      <div className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-[120px] animate-glow-pulse" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-amber-700/15 blur-[140px] animate-glow-pulse" />

      {/* Content */}
      <div className="relative z-10 container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in-up">
          <span className="h-px w-10 bg-primary/50" />
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.4em] text-primary/90 font-light">
            <Star className="h-3 w-3 fill-primary" />
            Cocina de autor · Caracas
          </span>
          <span className="h-px w-10 bg-primary/50" />
        </div>

        {/* Title */}
        <h1
          className="font-serif text-[3rem] leading-[0.95] sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground animate-fade-in-up"
          style={{ animationDelay: "0.1s", opacity: 0 }}
        >
          <span className="text-gold-gradient">Fredo</span>
          <br />
          <span className="font-light italic text-foreground/95">Sushi</span>
        </h1>

        {/* Tagline */}
        <p
          className="mt-8 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-foreground/75 font-light leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.25s", opacity: 0 }}
        >
          Donde el ritmo de Caracas se encuentra con la precisión del sushi
          japonés. Rolls firma, cócteles de la casa y una noche que vale la
          pena contar.
        </p>

        {/* CTAs */}
        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.4s", opacity: 0 }}
        >
          <button
            onClick={onReserveClick}
            className="group relative w-full sm:w-auto overflow-hidden rounded-full bg-primary px-10 py-4 text-sm sm:text-base uppercase tracking-[0.2em] font-medium text-primary-foreground transition-all duration-300 hover:shadow-[0_0_40px_-5px_oklch(0.82_0.13_82_/_0.6)] hover:scale-[1.02]"
          >
            <span className="relative z-10">Reservar mesa</span>
            <span className="absolute inset-0 bg-gradient-to-r from-amber-300/0 via-amber-100/40 to-amber-300/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#menu")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={cn(
              "w-full sm:w-auto rounded-full border border-foreground/25 px-10 py-4 text-sm sm:text-base uppercase tracking-[0.2em] font-light text-foreground/90 backdrop-blur-sm",
              "hover:border-primary/60 hover:text-primary transition-all duration-300",
            )}
          >
            Ver el menú
          </a>
        </div>

        {/* Stats strip */}
        <div
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.55s", opacity: 0 }}
        >
          {[
            { value: "+30", label: "Rolls de autor" },
            { value: "4.8", label: "Rating en Google" },
            { value: "12+", label: "Cócteles de la casa" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center border-l border-primary/15 first:border-l-0 px-2 sm:px-4"
            >
              <div className="font-serif text-2xl sm:text-4xl font-semibold text-primary">
                {stat.value}
              </div>
              <div className="mt-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-foreground/55">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#menu"
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector("#menu")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-foreground/50 hover:text-primary transition-colors"
        aria-label="Desplazarse hacia abajo"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
