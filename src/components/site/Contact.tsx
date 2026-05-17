import { useState, useRef } from "react";
import { z } from "zod";
import { MapPin, Phone, Clock, Mail, Calendar, Map, User } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const schema = z.object({
  name: z.string().trim().min(1, "Nombre requerido").max(100),
  phone: z.string().trim().min(6, "Teléfono inválido").max(30),
  email: z.string().trim().email("Email inválido").max(255),
  date: z.string().min(1, "Fecha requerida"),
  message: z.string().trim().max(1000).optional(),
});

const MAP_SRC =
  "https://www.google.com/maps?q=Espa%C3%B1a%2053%2C%20Avellaneda%2C%20Buenos%20Aires&output=embed";

function LazyMap() {
  const [active, setActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320px] border border-gold/40 bg-dark overflow-hidden cursor-pointer group"
      onClick={() => setActive(true)}
      role="button"
      aria-label="Cargar mapa"
    >
      {active ? (
        <iframe
          title="Mapa Somos Barber"
          src={MAP_SRC}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full gap-3 text-gold/70 group-hover:text-gold transition-colors">
          <Map className="h-10 w-10" />
          <span className="text-xs uppercase tracking-widest font-display">Ver en el mapa</span>
          <span className="text-[11px] text-foreground/40">España 53, Avellaneda</span>
        </div>
      )}
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = useState<{ ok?: boolean; msg: string } | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("field_nombre"),
      phone: formData.get("field_telefono"),
      email: formData.get("field_correo"),
      date: formData.get("field_fecha"),
      message: formData.get("field_mensaje") || "",
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setStatus({ ok: false, msg: parsed.error.issues[0]?.message ?? "Datos inválidos" });
      return;
    }
    const text = `Hola Somos Barber, Soy ${parsed.data.name}
    Quiero reservar un turno para el ${parsed.data.date}
    - ${parsed.data.name}
    - ${parsed.data.email}
    - ${parsed.data.phone}
    - ${parsed.data.message || ""}`.trim();
    window.open(`https://wa.me/5491125717120?text=${encodeURIComponent(text)}`, "_blank");
    setStatus({ ok: true, msg: "¡Te redirigimos a WhatsApp para confirmar tu turno!" });
    e.currentTarget.reset();
  };

  return (
    <section id="contacto" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle subtitle="Pasá a vernos o reservá tu turno online. Te esperamos.">
          Reservá tu Turno
        </SectionTitle>

        <div className="mt-14 grid md:grid-cols-2 gap-10">
          {/* Map + info */}
          <div>
            <LazyMap />
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <p className="text-sm text-foreground/80">
                  España 53, Avellaneda, Buenos Aires
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <a href="https://wa.me/5491125717120" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/80 hover:text-gold">
                  +54 9 11 2571-7120
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                <p className="text-sm text-foreground/80">
                  Lun a Sáb · 10:00 - 19:30 · Domingo cerrado
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="bg-dark p-8 md:p-10">
            <h3 className="font-display text-2xl uppercase tracking-[0.2em] text-dark-foreground mb-6">
              Reserva Online
            </h3>
            <div className="space-y-4">
              <Field icon={<User className="h-4 w-4" />}>
                <input
                  id="inp-nombre"
                  name="field_nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Nombre"
                  maxLength={100}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold outline-none py-2 text-sm text-dark-foreground placeholder:text-white/40"
                />
              </Field>
              <Field icon={<Phone className="h-4 w-4" />}>
                <input
                  id="inp-tel"
                  name="field_telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Teléfono"
                  maxLength={30}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold outline-none py-2 text-sm text-dark-foreground placeholder:text-white/40"
                />
              </Field>
              <Field icon={<Mail className="h-4 w-4" />}>
                <input
                  id="inp-correo"
                  name="field_correo"
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  maxLength={255}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold outline-none py-2 text-sm text-dark-foreground placeholder:text-white/40"
                />
              </Field>
              <Field icon={<Calendar className="h-4 w-4" />}>
                <input
                  id="inp-fecha"
                  name="field_fecha"
                  type="date"
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-gold outline-none py-2 text-sm text-dark-foreground placeholder:text-white/40 [color-scheme:dark]"
                />
              </Field>
              <textarea
                id="inp-mensaje"
                name="field_mensaje"
                placeholder="Mensaje (opcional)"
                maxLength={1000}
                rows={3}
                className="w-full bg-transparent border-b border-white/20 focus:border-gold outline-none py-2 text-sm text-dark-foreground placeholder:text-white/40 resize-none"
              />
            </div>

            {status && (
              <p className={`mt-4 text-sm ${status.ok ? "text-gold" : "text-red-400"}`}>{status.msg}</p>
            )}

            <button
              type="submit"
              className="mt-8 w-full bg-gold py-4 font-display text-xs uppercase tracking-[0.3em] text-gold-foreground hover:bg-gold/90 transition-colors"
            >
              Reservar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-gold">
      {icon}
      <div className="flex-1">{children}</div>
    </div>
  );
}
