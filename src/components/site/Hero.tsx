import hero from "@/assets/hero.jpg";
import logo from "@/assets/logo.jpg";

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <img
        src={hero}
        alt="Barbero trabajando en Somos Barber"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-dark/70" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-dark-foreground">
        <img
          src={logo}
          alt="Somos Barber Logo"
          className="h-28 w-28 rounded-full bg-white object-contain p-2 mb-6 shadow-2xl"
        />
        <p className="font-display text-xl font-bold uppercase tracking-[0.3em] text-gold mb-4">
          Avellaneda · Buenos Aires
        </p>
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-[0.05em] leading-[1.15]">
          Tené el estilo<br />que te merecés
        </h1>
        <div className="mt-6 flex items-center gap-3 text-gold">
          <span className="h-px w-12 bg-gold" />
          <p className="font-display italic uppercase text-base tracking-[0.1em] md:text-lg">
            arreglos de barba y cortes de estilo europeo
          </p>
          <span className="h-px w-12 bg-gold" />
        </div>
        <a
          href="#contacto"
          className="mt-10 inline-block bg-gold px-8 py-4 rounded-xl font-display font-semibold text-sm uppercase tracking-[0.25em] text-gold-foreground hover:bg-gold/90 transition-colors"
        >
          Reservá tu turno
        </a>
      </div>
    </section>
  );
}
