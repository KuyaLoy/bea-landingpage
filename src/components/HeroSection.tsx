import Image from "next/image";

interface HeroSectionProps {
  onExploreClick: () => void;
  onReserveClick: () => void;
}

export function HeroSection({ onExploreClick, onReserveClick }: HeroSectionProps) {
  return (
    <section
      className="relative w-full overflow-hidden flex items-center"
      style={{
        minHeight: "clamp(460px, 66vh, 620px)",
        backgroundColor: "var(--color-slate-deep)",
      }}
      aria-label="Waterfront dining overview"
    >
      <Image
        src="/images/hero-waterfront.jpg"
        alt="Twilight waterfront dining promenade at Marsa Al Noor in Dubai Marina"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "var(--color-scrim)" }}
        aria-hidden="true"
      />

      <div className="site-container relative z-10 py-16 md:py-20">
        <div className="max-w-2xl">
          <h1
            className="text-[40px] sm:text-[52px] md:text-[62px] font-light leading-[1.06] tracking-[-0.015em]"
            style={{ color: "var(--color-canvas)" }}
          >
            Eight waterfront tables along Dubai Marina
          </h1>
          <p
            className="mt-4 text-[16px] sm:text-[18px] font-normal leading-relaxed max-w-xl"
            style={{ color: "rgba(255, 255, 255, 0.9)" }}
          >
            From coastal Italian crudo and hinoki-counter omakase to sky-high Nikkei mixology, discover our signature dining destinations.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onReserveClick}
              className="px-6 py-3.5 text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
              style={{
                backgroundColor: "var(--color-teal)",
                color: "var(--color-teal-ink)",
              }}
            >
              Reserve a table
            </button>
            <button
              type="button"
              onClick={onExploreClick}
              className="px-6 py-3.5 text-[14px] font-medium rounded-[var(--radius-sm)] border transition-surface cursor-pointer"
              style={{
                borderColor: "rgba(255, 255, 255, 0.72)",
                color: "var(--color-canvas)",
                backgroundColor: "rgba(21, 36, 49, 0.35)",
              }}
            >
              Explore eight venues
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
