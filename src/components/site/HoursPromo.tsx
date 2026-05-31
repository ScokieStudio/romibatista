import bg from "@/assets/services-bg.jpg";
import { Phone } from "lucide-react";
import { Ornament } from "./Ornament";

const days = [
  { d: "Lun", h: "10:00 - 19:30" },
  { d: "Mar", h: "10:00 - 19:30" },
  { d: "Mié", h: "10:00 - 19:30" },
  { d: "Jue", h: "10:00 - 19:30" },
  { d: "Vie", h: "10:00 - 19:30" },
  { d: "Sáb", h: "10:00 - 19:30" },
];

export function HoursPromo() {
  return (
    <>
      <section className="relative py-20">
        <img src={bg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-dark/92" />
        <div className="relative mx-auto max-w-5xl px-4 text-center text-dark-foreground">
          <h2 className="font-display text-3xl md:text-4xl uppercase tracking-[0.2em]">
            Horarios de Atención
          </h2>
          <Ornament />
          <a
            href="tel:+5491125717120"
            className="inline-flex items-center gap-3 font-display text-xl md:text-2xl text-gold hover:text-gold/80 transition-colors mb-8"
          >
            <Phone className="h-5 w-5" />
            Llamanos: +54 911 2571 7120
          </a>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-6">
            {days.map((d) => (
              <div key={d.d} className="border border-gold/40 px-2 py-4">
                <p className="font-display text-sm uppercase tracking-[0.2em] text-gold">{d.d}</p>
                <p className="mt-1 text-xs text-white/70">{d.h}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/70">
            Domingo: <span className="text-gold font-semibold">CERRADO</span>
          </p>
        </div>
      </section>

      <section className="bg-gold py-6">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-display text-sm md:text-xl uppercase tracking-[0.2em] text-gold-foreground">
            ¡Llevate un <span className="text-dark">15% OFF</span> en tu primer turno online!
          </p>
          <a
            href="#contacto"
            className="bg-dark px-6 py-3 font-display text-xs rounded-xl uppercase tracking-[0.3em] text-dark-foreground hover:bg-dark/85 transition-colors"
          >
            Reservar Turno
          </a>
        </div>
      </section>
    </>
  );
}
