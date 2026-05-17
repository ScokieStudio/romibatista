import brush from "@/assets/about-brush.jpg";
import { Ornament } from "./Ornament";
import logo2 from "@/assets/logo2.png";

export function About() {
  return (
    <section id="nosotros" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -inset-4 border border-gold/30" />
          <img
            src={brush}
            alt="Foto del local desde afuera"
            width={800}
            height={1024}
            loading="lazy"
            className="relative w-full h-[50%] object-cover"
          />
        </div>
        <div>
          <p className="font-display text-lg uppercase tracking-[0.4em] text-gold mb-3">
            Bienvenidos a
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-[0.1em] text-foreground">
            Somos Barber
          </h2>
          <Ornament className="!my-6 !justify-start" />
          <p className="text-muted-foreground leading-relaxed mb-4">
            En Somos Barber combinamos estilo, precisión y buena atención para que cada corte destaque.
            Realizamos fades, degradés, barba y color, siempre cuidando cada detalle para que salgas renovado.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Un espacio cómodo, buena onda y pasión por lo que hacemos. <br />
            Pasá y dejanos encargarnos del resto.
          </p>
          <img
            src={logo2}
            alt="Logo Somos Barber"
            width={400}
            height={400}
            loading="lazy"
            className="hidden md:block relative w-[400px] h-[400px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
