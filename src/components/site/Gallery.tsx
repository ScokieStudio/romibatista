import { useState } from "react";
import { SectionTitle } from "./SectionTitle";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";
import g5 from "@/assets/g5.jpg";
import g6 from "@/assets/g6.jpg";
import g7 from "@/assets/g7.jpg";
import g8 from "@/assets/g8.jpg";
import g9 from "@/assets/g9.jpg";
import g10 from "@/assets/g10.jpg";
import g11 from "@/assets/g11.jpg";
import g12 from "@/assets/g12.jpg";

const items = [
  { src: g1, cat: "corte" },
  { src: g2, cat: "Masajes" },
  { src: g3, cat: "corte" },
  { src: g4, cat: "barba" },
  { src: g5, cat: "corte" },
  { src: g6, cat: "Masajes" },
  { src: g7, cat: "Masajes" },
  { src: g8, cat: "Masajes" },
  { src: g9, cat: "barba" },
  { src: g10, cat: "barba" },
  { src: g11, cat: "corte" },
  { src: g12, cat: "corte" },
];

const filters = [
  { id: "all", label: "Todo" },
  { id: "corte", label: "Corte de Cabello" },
  { id: "barba", label: "Arreglo de Barba" },
  { id: "Masajes", label: "Masajes Descontracturantes" },
];

export function Gallery() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? items : items.filter((i) => i.cat === active);

  return (
    <section id="galeria" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle subtitle="Algunos trabajos recientes y rincones de nuestra barbería.">
          Galería
        </SectionTitle>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`font-display text-xs md:text-sm uppercase tracking-[0.25em] transition-colors ${active === f.id ? "text-gold" : "text-foreground/70 hover:text-gold"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4">
          {filtered.map((it, i) => (
            <div key={i} className="mb-4 break-inside-avoid overflow-hidden group">
              <img
                src={it.src}
                alt="Galería Somos Barber"
                loading="lazy"
                className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
