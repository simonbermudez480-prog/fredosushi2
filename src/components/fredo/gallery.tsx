"use client";

const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=900&q=80",
    alt: "Detalle de rolls de sushi servidos en plato de cerámica oscura",
    label: "La pieza",
    span: "lg:row-span-2 lg:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    alt: "Interior de bar con luz cálida y barra de madera",
    label: "El ambiente",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    alt: "Cóctel servido en copa baja con hielo grande y twist cítrico",
    label: "El bar",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1583394293214-28a5b42f7f4a?auto=format&fit=crop&w=900&q=80",
    alt: "Chef preparando sushi en barra con cuchillo japonés",
    label: "El oficio",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1564489563601-c53cfc451e93?auto=format&fit=crop&w=900&q=80",
    alt: "Mano sirviendo cóctel con técnica molecular sobre barra iluminada",
    label: "La mixología",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    alt: "Tabla de sushi variada con salsas y garnish",
    label: "La mesa",
    span: "lg:col-span-2",
  },
];

export function GallerySection() {
  return (
    <section
      id="galeria"
      className="relative py-24 sm:py-32 bg-background overflow-hidden"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[400px] w-[400px] rounded-full bg-primary/6 blur-[120px]" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-primary/40" />
              <span className="text-xs uppercase tracking-[0.4em] text-primary/80">
                Ambiente
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-foreground">
              Una noche en <span className="text-gold-gradient">Fredo</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-foreground/65 leading-relaxed">
              Luz baja, madera oscura y la energía de la ciudad. El escenario
              perfecto para una cena que se queda en el recuerdo.
            </p>
          </div>
          <a
            href="https://www.instagram.com/fredosushi/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-primary border-b border-primary/30 hover:border-primary pb-1 transition-colors self-start md:self-auto"
          >
            Ver más en @fredosushi
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[260px] gap-3 sm:gap-4">
          {GALLERY.map((item, idx) => (
            <figure
              key={idx}
              className={`group relative overflow-hidden rounded-xl border border-primary/10 bg-card ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:saturate-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
              <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-primary/90 mb-1">
                  {item.label}
                </span>
                <span className="block h-px w-8 bg-primary/60 transition-all duration-500 group-hover:w-16" />
              </figcaption>
              <div className="absolute inset-0 ring-1 ring-inset ring-primary/0 group-hover:ring-primary/30 rounded-xl transition-all duration-500" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
