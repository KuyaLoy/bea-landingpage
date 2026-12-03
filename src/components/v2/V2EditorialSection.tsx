"use client";

import { ArrowRight } from "lucide-react";
import { V2_VENUES, type V2Venue } from "@/data/v2Venues";

interface V2EditorialSectionProps {
  onOpenMenu: (venue: V2Venue) => void;
  onOpenReserve: (venueId: string) => void;
}

export function V2EditorialSection({
  onOpenMenu,
  onOpenReserve,
}: V2EditorialSectionProps) {
  const featured =
    V2_VENUES.find((v) => v.id === "brasserie-1928") ?? V2_VENUES[4];

  return (
    <section
      id="editorial-experience"
      aria-labelledby="editorial-heading"
      className="relative overflow-hidden bg-[#F5F1E8] py-20 text-[#191919] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-7">
            <div className="v2-image-clip relative aspect-[16/11] w-full overflow-hidden rounded-[2px] bg-[#101820]/10">
              <img
                src="/assets/images/venues/brasserie-1928.webp"
                alt="The Brasserie 1928 velvet banquettes and ornate 1920s Paris mirrors"
                width={1400}
                height={963}
                loading="lazy"
                className="v2-parallax h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 hidden items-center justify-between border-t border-[#101820]/15 pt-3 text-[12px] text-[#686157] sm:flex">
              <span style={{ fontFamily: "var(--v2-font-body)" }}>
                Featured Destination — {featured.zone}
              </span>
              <span style={{ fontFamily: "var(--v2-font-body)" }}>
                Daily {featured.hours}
              </span>
            </div>
          </div>

          <div className="v2-reveal lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" aria-hidden="true" />
              <span
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#686157]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Featured Venue
              </span>
            </div>

            <h2
              id="editorial-heading"
              className="text-[clamp(2.25rem,3.8vw,3.35rem)] font-normal leading-[1.08] text-[#101820]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Brasserie 1928
            </h2>

            <p
              className="mt-2 text-[17px] italic text-[#686157]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              More Than Dining. An Experience to Remember.
            </p>

            <img
              src="/assets/decorative/decorative-divider.svg"
              alt=""
              width={240}
              height={18}
              aria-hidden="true"
              className="my-6 h-4 w-auto opacity-80"
            />

            <p
              className="text-[15px] leading-[1.75] text-[#191919]/85"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              {featured.editorialDescription} From tableside Dover sole to
              late-evening aperitifs, every detail honours culinary craftsmanship
              and unhurried waterfront hospitality.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#101820]/14 py-5">
              <div>
                <p
                  className="text-[24px] font-normal text-[#101820]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  1928
                </p>
                <p
                  className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#686157]"
                  style={{ fontFamily: "var(--v2-font-body)" }}
                >
                  Heritage-Inspired
                </p>
              </div>
              <div className="border-x border-[#101820]/14 px-4">
                <p
                  className="text-[24px] font-normal text-[#101820]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {featured.seats}
                </p>
                <p
                  className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#686157]"
                  style={{ fontFamily: "var(--v2-font-body)" }}
                >
                  Dining Seats
                </p>
              </div>
              <div>
                <p
                  className="text-[24px] font-normal text-[#101820]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Marina
                </p>
                <p
                  className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#686157]"
                  style={{ fontFamily: "var(--v2-font-body)" }}
                >
                  Waterfront Views
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenReserve(featured.id)}
                data-track="reserve_click"
                data-track-venue={featured.id}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-[2px] bg-[#C5A572] px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#101820] transition-colors duration-200 hover:bg-[#D4B888]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Reserve at The Brasserie 1928
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onOpenMenu(featured)}
                data-track="menu_click"
                data-track-venue={featured.id}
                className="cursor-pointer border-b border-[#101820]/40 pb-1 text-[12px] font-medium uppercase tracking-[0.14em] text-[#101820] transition-colors hover:border-[#C5A572] hover:text-[#686157]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
