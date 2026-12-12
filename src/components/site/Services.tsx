import bg from "@/assets/services-bg.jpg";
import peloImg from "@/assets/pelo.png";
import barbaImg from "@/assets/barba.png";
import peloybarbaImg from "@/assets/peloybarba.png";
import { useEffect, useState } from "react";
import { SectionTitle } from "./SectionTitle";

/* ── Datos agrupados por columna ─────────────────────────────────── */
/* Los precios se cargan desde el panel (/admin) vía /api/precios.php.
   Los de acá se usan solo si la API no responde. Mantener los ids en
   sincronía con SB_CATALOGO en public/api/_comun.php. */
const columns = [
  {
    id: "haircuts",
    image: peloImg,
    items: [
      {
        id: "corte-clasico",
        name: "Corte clásico",
        price: 20000,
        desc: "Corte clásico con tijera y máquina",
      },
      {
        id: "color",
        name: "Color",
        price: 60000,
        desc: "Coloración personalizada con productos profesionales.",
      },
      {
        id: "mechas",
        name: "Mechas",
        price: 55000,
        desc: "Mechas personalizadas para renovar tu estilo.",
      },
      {
        id: "mechas-corte",
        name: "Mechas/corte",
        price: 65000,
        desc: "Mechas + corte profesional adaptado a tu look.",
      },
    ],
  },
  {
    id: "beard",
    image: barbaImg,
    items: [
      { id: "barba", name: "Barba", price: 13000, desc: "Diseño y arreglo completo de barba" },
      {
        id: "corte-jubilado",
        name: "Corte jubilado",
        price: 16000,
        desc: "Corte clásico con descuento para jubilados.",
      },
      {
        id: "corte-barba-jubilado",
        name: "Corte y Barba jubilado",
        price: 18000,
        desc: "Corte + barba con descuento para jubilados.",
      },
    ],
  },
  {
    id: "extra",
    image: peloybarbaImg,
    items: [
      {
        id: "corte-barba",
        name: "Corte y Barba",
        price: 22000,
        desc: "Corte clásico + diseño de barba",
      },
      {
        id: "global",
        name: "Global",
        price: 65000,
        desc: "Coloración global completa con asesoramiento profesional.",
      },
      {
        id: "global-corte",
        name: "Global/corte",
        price: 75000,
        desc: "Color global + corte personalizado.",
      },
      {
        id: "lavado",
        name: "Lavado",
        price: 5000,
        desc: "Lavado capilar con productos profesionales.",
      },
    ],
  },
];

const formatPrice = (value: number) => `$${value.toLocaleString("es-AR")}`;

/* Precios del panel; null mientras cargan. Si fallan, quedan los de arriba. */
function usePanelPrices() {
  const [prices, setPrices] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    fetch("/api/precios.php", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) =>
        setPrices(data?.precios && typeof data.precios === "object" ? data.precios : {}),
      )
      .catch(() => setPrices({}))
      .finally(() => clearTimeout(timeout));

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return prices;
}

/* ── Componente principal ────────────────────────────────────────── */
export function Services() {
  const panelPrices = usePanelPrices();

  return (
    <section id="servicios" className="relative py-24 md:py-32">
      <img
        src={bg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-dark/90" />

      <div className="relative mx-auto max-w-6xl px-4">
        <SectionTitle light subtitle="Servicios pensados para el hombre que cuida cada detalle.">
          Servicios
        </SectionTitle>

        {/* ── Grid de 3 columnas ── */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 sm:grid-cols-1">
          {columns.map((col) => (
            <div
              key={col.id}
              className="
                group
                relative flex flex-col
                border border-gold/30
                bg-dark/80
                rounded-sm
                overflow-hidden
                transition-colors
                hover:border-gold/70
              "
            >
              {/* Imagen centrada arriba */}
              <div className="flex justify-center pt-8 pb-4">
                <img
                  src={col.image}
                  alt={col.id}
                  className="h-24 w-24 object-contain brightness-110 filter"
                />
              </div>

              {/* Separador */}
              <div className="mx-6 h-px bg-gold/25 mb-6" />

              {/* Lista de servicios */}
              <ul className="px-6 pb-8 flex flex-col gap-5">
                {col.items.map((item) => {
                  const price = panelPrices?.[item.id];
                  return (
                    <li key={item.id}>
                      {/* Nombre ……… Precio */}
                      <div className="flex items-end gap-1">
                        <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-dark-foreground whitespace-nowrap">
                          {item.name}
                        </span>
                        {/* línea punteada */}
                        <span className="flex-1 mb-[3px] border-b border-dotted border-gold/40 min-w-[1rem]" />
                        <span
                          className={`font-display text-sm font-bold text-gold whitespace-nowrap transition-opacity duration-300 ${
                            panelPrices === null ? "opacity-0" : "opacity-100"
                          }`}
                        >
                          {formatPrice(typeof price === "number" && price > 0 ? price : item.price)}
                        </span>
                      </div>
                      {/* Descripción */}
                      <p className="mt-1 text-xs text-white/55 leading-relaxed">{item.desc}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
