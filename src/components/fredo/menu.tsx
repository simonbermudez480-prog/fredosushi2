"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Category = "rolls" | "coccteles";

interface Dish {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
  category: Category;
}

const DISHES: Dish[] = [
  {
    name: "Roll Ávila",
    description:
      "Salmón flameado, queso crema, aguacate y un toque de ají dulce criollo. Cremoso, ahumado y profundamente caraqueño.",
    price: "$14",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=900&q=80",
    tag: "Firma de la casa",
    category: "rolls",
  },
  {
    name: "Fredo Special",
    description:
      "Atún rojo, langostino crujiente, jalapeño y salsa de mango. El roll que le dio nombre al lugar.",
    price: "$18",
    image:
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=900&q=80",
    tag: "Más pedido",
    category: "rolls",
  },
  {
    name: "Caracas Nights",
    description:
      "Robata de anguila, pepino, masago y salsa unagi. Dulce, salado y brillante — como una noche en El Ávila.",
    price: "$16",
    image:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=80",
    category: "rolls",
  },
  {
    name: "Tokyo Sabana",
    description:
      "Hamachi, trufa negra, caviar y polvo de oro. La pieza que reservamos para los que celebran en grande.",
    price: "$24",
    image:
      "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&w=900&q=80",
    tag: "Edición limitada",
    category: "rolls",
  },
  {
    name: "Nikkei Sour",
    description:
      "Pisco quebranta, limón persa, clara de huevo y un dash de ají limo. Peru-Japón en cada sorbo.",
    price: "$9",
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
    tag: "Coctelería",
    category: "coccteles",
  },
  {
    name: "Fredo Old Fashioned",
    description:
      "Bourbon envejecido, angostura naranja, azúcar mascabado y hielo grande. Lento, dorado y sin prisa.",
    price: "$11",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
    tag: "Firma",
    category: "coccteles",
  },
  {
    name: "Yuzu Spritz",
    description:
      "Prossecco, yuzu fresco, miel de jengibre y soda. Cítrico, burbujeante y refrescante para el calor caraqueño.",
    price: "$8",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
    category: "coccteles",
  },
  {
    name: "Matcha Espresso",
    description:
      "Gin botánico, licor de matcha, espresso recién extraído y twist de naranja. Energía y elegancia.",
    price: "$10",
    image:
      "https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?auto=format&fit=crop&w=900&q=80",
    category: "coccteles",
  },
];

const TABS: { id: Category; label: string; sublabel: string }[] = [
  { id: "rolls", label: "Rolls de autor", sublabel: "Firma de la cocina" },
  { id: "coccteles", label: "Coctelería", sublabel: "Bar de la casa" },
];

export function MenuSection() {
  const [active, setActive] = useState<Category>("rolls");
  const filtered = DISHES.filter((d) => d.category === active);

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 bg-background overflow-hidden"
    >
      {/* Decorative top divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Background ornament */}
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/40" />
            <span className="text-xs uppercase tracking-[0.4em] text-primary/80">
              Carta seleccionada
            </span>
            <span className="h-px w-8 bg-primary/40" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
            Lo que <span className="text-gold-gradient">estás por probar</span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-foreground/65 leading-relaxed">
            Una selección de nuestras creaciones más pedidas. Cada pieza se
            prepara al momento, con producto fresco y la técnica que nos define.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-full border border-primary/20 bg-card/50 backdrop-blur-sm p-1.5">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "relative px-5 sm:px-8 py-2.5 rounded-full text-sm uppercase tracking-[0.15em] transition-all duration-300",
                  active === tab.id
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_-5px_oklch(0.82_0.13_82_/_0.5)]"
                    : "text-foreground/70 hover:text-primary",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of dishes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dish, idx) => (
            <article
              key={dish.name}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-primary/12 bg-card/60 backdrop-blur-sm transition-all duration-500 hover:border-primary/40 hover:bg-card/80 hover:shadow-[0_20px_60px_-20px_oklch(0.07_0.008_70_/_0.9)]"
              style={{ animationDelay: `${idx * 0.08}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={dish.image}
                  alt={`${dish.name} — ${dish.description}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                {dish.tag && (
                  <span className="absolute top-3 left-3 rounded-full bg-primary/90 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-primary-foreground backdrop-blur-sm">
                    {dish.tag}
                  </span>
                )}
                {/* Price badge */}
                <div className="absolute bottom-3 right-3 flex items-center justify-center h-12 w-12 rounded-full bg-background/90 backdrop-blur-md border border-primary/30">
                  <span className="font-serif text-sm font-semibold text-primary">
                    {dish.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col gap-2 flex-1">
                <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {dish.name}
                </h3>
                <p className="text-sm text-foreground/65 leading-relaxed flex-1">
                  {dish.description}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </article>
          ))}
        </div>

        {/* Footer note + CTA */}
        <div className="mt-14 text-center">
          <p className="text-sm text-foreground/55 italic mb-5">
            La carta completa cambia cada temporada. Pregunta a tu mesonero por
            las ediciones especiales de la noche.
          </p>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contacto")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-primary border-b border-primary/30 hover:border-primary pb-1 transition-colors"
          >
            Solicitar carta completa
          </a>
        </div>
      </div>
    </section>
  );
}
