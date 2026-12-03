"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { V2_VENUES, type V2Venue } from "@/data/v2Venues";

interface V2VenuesCarouselProps {
  onOpenMenu: (venue: V2Venue) => void;
  onOpenReserve: (venueId: string) => void;
}

export function V2VenuesCarousel({
  onOpenMenu,
  onOpenReserve,
}: V2VenuesCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
    setScrollProgress(progress);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    onScroll();
    emblaApi.on("select", onSelect);
    emblaApi.on("scroll", onScroll);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("scroll", onScroll);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect, onScroll]);

  return (
    <section
      id="signature-venues"
      aria-labelledby="signature-venues-heading"
      className="bg-[#101820] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="v2-reveal mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" aria-hidden="true" />
              <span
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A572]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Our Collection
              </span>
            </div>
            <h2
              id="signature-venues-heading"
              className="text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#FAF8F4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Eight Signature Venues
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:max-w-md lg:items-end">
            <p
              className="text-[14px] leading-[1.65] text-[#A39B8E] lg:text-right"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              From contemporary international cuisine to timeless classics, discover a
              curated collection of dining experiences set along Dubai Marina.
            </p>

            <div className="flex items-center gap-4">
              <span
                className="text-[12px] tracking-[0.18em] text-[#A39B8E] tabular-nums"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                0{Math.min(selectedIndex + 1, V2_VENUES.length)} / 0{V2_VENUES.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  disabled={!canPrev}
                  aria-label="Previous venues"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5F1E8]/20 text-[#FAF8F4] transition-colors hover:border-[#C5A572] hover:text-[#C5A572] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollNext()}
                  disabled={!canNext}
                  aria-label="Next venues"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5F1E8]/20 text-[#FAF8F4] transition-colors hover:border-[#C5A572] hover:text-[#C5A572] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef} role="region" aria-label="Eight Signature Venues Carousel">
          <div className="-ml-5 flex">
            {V2_VENUES.map((venue) => (
              <article
                key={venue.id}
                className="min-w-0 flex-[0_0_82%] pl-5 sm:flex-[0_0_48%] lg:flex-[0_0_31%] xl:flex-[0_0_25%]"
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-[2px] border border-[#F5F1E8]/12 bg-[#151F29]">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={venue.image}
                      alt={`${venue.name} — ${venue.cuisine}`}
                      width={800}
                      height={1067}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(16,24,32,0.92) 0%, rgba(16,24,32,0.35) 45%, rgba(16,24,32,0) 100%)",
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span
                        className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#C5A572]"
                        style={{ fontFamily: "var(--v2-font-body)" }}
                      >
                        {venue.cuisine}
                      </span>
                      <h3
                        className="mt-1.5 text-[28px] font-normal leading-tight text-[#FAF8F4]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {venue.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <p
                      className="text-[13.5px] leading-[1.6] text-[#A39B8E]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      {venue.shortDescription}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F5F1E8]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenMenu(venue)}
                        data-track="menu_click"
                        data-track-venue={venue.id}
                        className="group/btn inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#C5A572] transition-colors hover:text-[#FAF8F4]"
                        style={{ fontFamily: "var(--v2-font-body)" }}
                      >
                        Discover
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                          strokeWidth={1.35}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenReserve(venue.id)}
                        data-track="reserve_click"
                        data-track-venue={venue.id}
                        className="cursor-pointer text-[11px] uppercase tracking-[0.14em] text-[#F5F1E8]/80 underline-offset-4 transition-colors hover:text-[#C5A572] hover:underline"
                        style={{ fontFamily: "var(--v2-font-body)" }}
                      >
                        Reserve
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 h-[1px] w-full bg-[#F5F1E8]/12" aria-hidden="true">
          <div
            className="h-full bg-[#C5A572] transition-all duration-300"
            style={{ width: `${Math.max(15, scrollProgress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
