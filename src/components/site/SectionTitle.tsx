import { Ornament } from "./Ornament";

export function SectionTitle({
  children,
  light = false,
  subtitle,
}: {
  children: React.ReactNode;
  light?: boolean;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <h2
        className={`font-display text-3xl md:text-5xl font-semibold uppercase tracking-[0.15em] ${
          light ? "text-dark-foreground" : "text-foreground"
        }`}
      >
        {children}
      </h2>
      <Ornament />
      {subtitle && (
        <p
          className={`max-w-xl text-sm md:text-base ${
            light ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
