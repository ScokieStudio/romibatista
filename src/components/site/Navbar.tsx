import { useState, useEffect } from "react";
import { Menu, X, Scissors } from "lucide-react";
import logo from "@/assets/logobco.png";

const links = [
  { href: "home", label: "Home" },
  { href: "nosotros", label: "Nosotros" },
  { href: "servicios", label: "Servicios" },
  { href: "barberos", label: "Barberos" },
  { href: "galeria", label: "Galería" },
  { href: "contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark/95 backdrop-blur shadow-lg" : "bg-transparent"
        }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 py-3">
        <a href="#home" className="flex items-center gap-2 text-dark-foreground">
          <img src={logo} alt="Somos Barber" className="h-16 w-16 rounded-full bg-transparent object-contain" />
          <span className="font-display text-lg font-semibold uppercase tracking-[0.2em] hidden sm:block">
            Somos Barber
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={`#${l.href}`}
                className="font-display text-sm uppercase tracking-[0.2em] text-dark-foreground/90 hover:text-gold transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            className="hidden md:inline-flex items-center gap-2 bg-gold px-5 py-2.5 rounded-xl font-display text-xs uppercase tracking-[0.10em] text-gold-foreground hover:bg-gold/90 transition-colors"
          >
            <Scissors className="h-4 w-4" />
            Reservar Turno
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-dark-foreground p-2"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden bg-dark border-t border-white/10">
          <ul className="flex flex-col p-4 gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={`#${l.href}`}
                  onClick={() => setOpen(false)}
                  className="block w-full text-left font-display text-sm uppercase tracking-[0.2em] text-dark-foreground/90 hover:text-gold py-2"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="block w-full bg-gold px-5 py-3 text-center font-display text-xs uppercase tracking-[0.10em] text-gold-foreground"
              >
                Reservar Turno
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
