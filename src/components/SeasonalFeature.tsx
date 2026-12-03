import Image from "next/image";

interface SeasonalFeatureProps {
  onReserveClick: () => void;
}

export function SeasonalFeature({ onReserveClick }: SeasonalFeatureProps) {
  return (
    <section
      id="seasonal"
      className="py-16 md:py-24"
      style={{ backgroundColor: "var(--color-canvas)" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] gap-10 lg:gap-16 items-center">
          <div className="min-w-0">
            <h2
              className="text-[34px] sm:text-[42px] font-light leading-[1.12]"
              style={{ color: "var(--color-slate)" }}
            >
              Gather along the promenade this winter season
            </h2>
            <p
              className="mt-5 text-[16px] leading-relaxed max-w-lg"
              style={{ color: "var(--color-ink-muted)" }}
            >
              As golden hour settles over Dubai Marina, our eight waterfront kitchens open their terraces for seasonal tasting menus, sunset aperitifs, and candlelit family-style feasts.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="px-6 py-3 text-[14px] font-medium rounded-[var(--radius-sm)] border transition-surface cursor-pointer"
                style={{
                  borderColor: "var(--color-slate)",
                  color: "var(--color-slate)",
                  backgroundColor: "transparent",
                }}
              >
                Book winter terrace
              </button>
              <a
                href="#venues"
                className="text-[14px] font-medium underline underline-offset-4 transition-surface hover:opacity-75"
                style={{ color: "var(--color-slate)" }}
              >
                Browse all eight venues
              </a>
            </div>
          </div>

          <div
            className="relative w-full aspect-[4/3] overflow-hidden rounded-[var(--radius-md)]"
            style={{ backgroundColor: "var(--color-sand)" }}
          >
            <Image
              src="/images/seasonal-winter.jpg"
              alt="Candlelit waterfront terrace table at golden hour in Dubai Marina"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
