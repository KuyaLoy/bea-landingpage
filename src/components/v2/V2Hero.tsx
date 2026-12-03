"use client";

import { ArrowRight, ChevronDown } from "lucide-react";

interface V2HeroProps {
  onOpenReserve: (venueId?: string) => void;
}

export function V2Hero({ onOpenReserve }: V2HeroProps) {
  return (
    <section
      id="top"
      aria-label="Marsa Al Noor — Dubai Marina Dining"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#101820] pt-24 pb-20 lg:min-h-[96vh]"
    >
      <div className="v2-hero-bg absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/assets/images/hero/dubai-marina-hero.webp"
          alt="Waterfront dining table overlooking Dubai Marina skyline at dusk"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="v2-ken-burns h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,24,32,0.90) 0%, rgba(16,24,32,0.68) 48%, rgba(16,24,32,0.30) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: "linear-gradient(to top, #101820 0%, rgba(16,24,32,0) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-2xl">
          <div className="v2-hero-reveal mb-5 flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C5A572]" aria-hidden="true" />
            <span
              className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Dubai Marina Dining
            </span>
          </div>

          <h1
            className="v2-hero-reveal text-[clamp(2.85rem,5.4vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#FAF8F4]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            A World of Dining
            <br />
            by the Water
          </h1>

          <p
            className="v2-hero-reveal mt-6 max-w-lg text-[16px] leading-[1.7] text-[#F5F1E8]/85 lg:text-[17px]"
            style={{ fontFamily: "var(--v2-font-body)" }}
          >
            Eight distinctive dining destinations, where exceptional cuisine meets
            the extraordinary beauty of Dubai.
          </p>

          <div className="v2-hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenReserve()}
              data-track="reserve_click"
              data-track-source="hero"
              className="group inline-flex cursor-pointer items-center gap-3 rounded-[2px] bg-[#C5A572] px-7 py-4 text-[12px] font-medium uppercase tracking-[0.15em] text-[#101820] transition-colors duration-200 hover:bg-[#D4B888]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Reserve a Table
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </button>

            <a
              href="#signature-venues"
              className="inline-flex items-center justify-center rounded-[2px] border border-[#F5F1E8]/35 bg-[#101820]/35 px-7 py-4 text-[12px] font-medium uppercase tracking-[0.15em] text-[#FAF8F4] transition-colors duration-200 hover:border-[#C5A572] hover:text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Explore Our Venues
            </a>
          </div>
        </div>
      </div>

      <a
        href="#signature-venues"
        aria-label="Discover signature venues"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#A39B8E] transition-colors hover:text-[#C5A572]"
      >
        <span
          className="text-[10px] uppercase tracking-[0.25em]"
          style={{ fontFamily: "var(--v2-font-body)" }}
        >
          Discover
        </span>
        <ChevronDown className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
      </a>
    </section>
  );
}
