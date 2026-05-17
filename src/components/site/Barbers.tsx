import { Instagram, Facebook, Twitter } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import b1 from "@/assets/barber-1.jpg";
import b2 from "@/assets/barber-2.jpg";
import b3 from "@/assets/barber-3.jpg";
import b4 from "@/assets/barber-4.jpg";

const team = [
  { name: "Dario Manrique", role: "Barbero y Masajista", img: b1 },
  { name: "Tobias Cardozo", role: "Barbero y Colorista", img: b2 },
  { name: "Mauricio Sena", role: "Barbero", img: b3 },
  { name: "Franco Pauri", role: "Barbero", img: b4 },
];

export function Barbers() {
  return (
    <section id="barberos" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle subtitle="Profesionales apasionados por el oficio. Cada uno con su estilo y técnica.">
          Nuestro Equipo
        </SectionTitle>

        <div className="mt-14 grid gap-6 grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <article key={t.name} className="group text-center">
              <div className="relative overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  width={800}
                  height={1024}
                  loading="lazy"
                  className="h-[320px] md:h-[400px] w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-115 transition-all duration-500"
                />
              </div>
              <div className="bg-dark py-5 px-3">
                <h3 className="font-display text-base font-semibold uppercase tracking-[0.2em] text-dark-foreground">
                  {t.name}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-gold">— {t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
