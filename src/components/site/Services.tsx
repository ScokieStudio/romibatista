import bg from "@/assets/services-bg.jpg";
import peloImg from "@/assets/pelo.png";
import barbaImg from "@/assets/barba.png";
import peloybarbaImg from "@/assets/peloybarba.png";
import { SectionTitle } from "./SectionTitle";


/* ── Datos agrupados por columna ─────────────────────────────────── */
const columns = [
  {
    id: "haircuts",
    image: peloImg,
    items: [
      { name: "Corte clásico", price: "$18.000", desc: "Corte clásico con tijera y máquina" },
      { name: "Color", price: "$60.000", desc: "Coloración personalizada con productos profesionales." },
      { name: "Mechas", price: "$50.000", desc: "Mechas personalizadas para renovar tu estilo." },
      { name: "Mechas/corte", price: "$65.000", desc: "Mechas + corte profesional adaptado a tu look." },
    ],
  },
  {
    id: "beard",
    image: barbaImg,
    items: [
      { name: "Barba", price: "$11.000", desc: "Diseño y arreglo completo de barba" },
      { name: "Corte jubilado", price: "$14.000", desc: "Corte clásico con descuento para jubilados." },
      { name: "Corte y Barba jubilado", price: "$16.000", desc: "Corte + barba con descuento para jubilados." },
    ],
  },
  {
    id: "extra",
    image: peloybarbaImg,
    items: [
      { name: "Corte y Barba", price: "$20.000", desc: "Corte clásico + diseño de barba" },
      { name: "Global", price: "$60.000", desc: "Coloración global completa con asesoramiento profesional." },
      { name: "Global/corte", price: "$75.000", desc: "Color global + corte personalizado." },
      { name: "Lavado", price: "$5.000", desc: "Lavado capilar con productos profesionales." },
    ],
  },
];

/* ── Componente principal ────────────────────────────────────────── */
export function Services() {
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
        <SectionTitle
          light
          subtitle="Servicios pensados para el hombre que cuida cada detalle."
        >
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
                <img src={col.image} alt={col.id} className="h-24 w-24 object-contain brightness-110 filter" />
              </div>

              {/* Separador */}
              <div className="mx-6 h-px bg-gold/25 mb-6" />

              {/* Lista de servicios */}
              <ul className="px-6 pb-8 flex flex-col gap-5">
                {col.items.map((item) => (
                  <li key={item.name}>
                    {/* Nombre ……… Precio */}
                    <div className="flex items-end gap-1">
                      <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-dark-foreground whitespace-nowrap">
                        {item.name}
                      </span>
                      {/* línea punteada */}
                      <span className="flex-1 mb-[3px] border-b border-dotted border-gold/40 min-w-[1rem]" />
                      <span className="font-display text-sm font-bold text-gold whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    {/* Descripción */}
                    <p className="mt-1 text-xs text-white/55 leading-relaxed">
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
