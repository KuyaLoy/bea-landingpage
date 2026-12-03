"use client";

import { useState } from "react";
import { ArrowRight, Clock, Utensils } from "lucide-react";
import {
  V2_DIRECTORY_CATEGORIES,
  V2_VENUES,
  type V2DirectoryCategory,
  type V2Venue,
} from "@/data/v2Venues";
import { trackV2Event } from "@/lib/v2Track";

interface V2VenueDirectoryProps {
  onOpenMenu: (venue: V2Venue) => void;
  onOpenReserve: (venueId: string) => void;
}

export function V2VenueDirectory({
  onOpenMenu,
  onOpenReserve,
}: V2VenueDirectoryProps) {
  const [activeCategory, setActiveCategory] =
    useState<V2DirectoryCategory>("All Venues");

  const filteredVenues =
    activeCategory === "All Venues"
      ? V2_VENUES
      : V2_VENUES.filter((v) => v.directoryCategory === activeCategory);

  const handleCategoryChange = (cat: V2DirectoryCategory) => {
    setActiveCategory(cat);
    trackV2Event("venue_filter", { category: cat });
  };

  return (
    <section
      id="venues-directory"
      aria-labelledby="directory-heading"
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
                Explore
              </span>
            </div>
            <h2
              id="directory-heading"
              className="text-[clamp(2.25rem,4vw,3.4rem)] font-normal leading-[1.08] text-[#FAF8F4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Find Your Perfect Dining Experience
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter venues by dining style"
            className="flex flex-wrap gap-2 lg:shrink-0 lg:flex-nowrap"
          >
            {V2_DIRECTORY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`cursor-pointer whitespace-nowrap rounded-[2px] px-4 py-2.5 text-[12px] font-medium tracking-[0.08em] transition-colors duration-200 ${
                    isActive
                      ? "bg-[#C5A572] text-[#101820]"
                      : "border border-[#F5F1E8]/20 text-[#F5F1E8]/80 hover:border-[#C5A572] hover:text-[#FAF8F4]"
                  }`}
                  style={{ fontFamily: "var(--v2-font-body)" }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredVenues.map((venue) => (
            <article
              key={venue.id}
              className="group flex flex-col overflow-hidden rounded-[2px] border border-[#F5F1E8]/12 bg-[#151F29] transition-colors duration-300 hover:border-[#C5A572]/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={venue.image}
                  alt={`${venue.name} — ${venue.cuisine}`}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(16,24,32,0.85) 0%, rgba(16,24,32,0.12) 60%, rgba(16,24,32,0) 100%)",
                  }}
                />
                <span
                  className="absolute top-3 left-3 rounded-[2px] bg-[#101820]/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#C5A572]"
                  style={{ fontFamily: "var(--v2-font-body)" }}
                >
                  {venue.directoryCategory}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3
                    className="text-[24px] font-normal leading-tight text-[#FAF8F4]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {venue.name}
                  </h3>
                  <p
                    className="mt-1 text-[12px] text-[#C5A572]"
                    style={{ fontFamily: "var(--v2-font-body)" }}
                  >
                    {venue.cuisine}
                  </p>
                  <p
                    className="mt-3 text-[13.5px] leading-[1.6] text-[#A39B8E]"
                    style={{ fontFamily: "var(--v2-font-body)" }}
                  >
                    {venue.shortDescription}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-4 flex items-center gap-2 border-t border-[#F5F1E8]/10 pt-3.5 text-[12px] text-[#A39B8E]">
                    <Clock className="h-3.5 w-3.5 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                    <span style={{ fontFamily: "var(--v2-font-body)" }}>
                      {venue.hours}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenMenu(venue)}
                      data-track="menu_click"
                      data-track-venue={venue.id}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] border border-[#F5F1E8]/22 px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#FAF8F4] transition-colors hover:border-[#C5A572] hover:text-[#C5A572]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      <Utensils className="h-3.5 w-3.5" strokeWidth={1.35} aria-hidden="true" />
                      View Menu
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenReserve(venue.id)}
                      data-track="reserve_click"
                      data-track-venue={venue.id}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[2px] bg-[#C5A572] px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#101820] transition-colors hover:bg-[#D4B888]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Reserve
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.35} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
