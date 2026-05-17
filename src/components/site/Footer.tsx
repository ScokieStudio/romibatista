import { MapPin, Calendar, Clock, Instagram } from "lucide-react";
import logo from "@/assets/logobco.png";

const TiktokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-dark text-dark-foreground">
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/50 order-2 md:order-1">
            © {new Date().getFullYear()} Somos Barber · Todos los derechos reservados - Hecho con <span className="text-primary">♥</span> por <a href="https://www.scokiestudio.com/" target="_blank" rel="noreferrer" className="text-primary hover:underline">ScokieStudio Design</a>
          </p>
          <a href="#home" className="order-1 md:order-2">
            <img src={logo} alt="Somos Barber" className="h-14 w-14 rounded-full bg-transparent object-contain" />
          </a>
          <div className="flex items-center gap-3 order-3">
            <Social href="https://www.instagram.com/somos.barber/"><Instagram className="h-4 w-4" /></Social>
            <Social href="https://www.tiktok.com/@somos.barber"><TiktokIcon className="h-4 w-4" /></Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Item({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center md:items-start gap-3">
      <div className="flex h-10 w-10 items-center justify-center border border-gold/50 text-gold">{icon}</div>
      <h4 className="font-display text-sm uppercase tracking-[0.25em] text-gold">{title}</h4>
      <p className="text-sm text-white/70 leading-relaxed">{children}</p>
    </div>
  );
}

function Social({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="p-2 border border-white/20 text-white/70 hover:border-gold hover:text-gold transition-colors">
      {children}
    </a>
  );
}
