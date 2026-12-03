"use client";

import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  CUISINE_CATEGORIES,
  CuisineCategory,
  Venue,
  WATERFRONT_ZONES,
} from "@/data/venues";

interface VenueGridProps {
  venues: Venue[];
  selectedCategory: CuisineCategory;
  onSelectCategory: (category: CuisineCategory) => void;
  selectedZone: string;
  onSelectZone: (zone: string) => void;
  onReserveVenue: (venue: Venue) => void;
  onExploreMenu: (venue: Venue) => void;
}

export function VenueGrid({
  venues,
  selectedCategory,
  onSelectCategory,
  selectedZone,
  onSelectZone,
  onReserveVenue,
  onExploreMenu,
}: VenueGridProps) {
  return (
    <section
      id="venues"
      className="py-16 md:py-24"
      style={{ backgroundColor: "var(--color-sand)" }}
      aria-label="Eight signature dining venues"
    >
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: "var(--color-border)" }}>
          <div className="max-w-xl">
            <h2
              className="text-[34px] sm:text-[42px] font-light leading-[1.12]"
              style={{ color: "var(--color-slate)" }}
            >
              The dining collection
            </h2>
            <p
              className="mt-3 text-[15px] leading-relaxed"
              style={{ color: "var(--color-ink-muted)" }}
            >
              Filter by culinary mood or waterfront setting, inspect signature dishes, and reserve directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label htmlFor="zone-filter" className="sr-only">
              Filter by waterfront zone
            </label>
            <select
              id="zone-filter"
              value={selectedZone}
              onChange={(e) => onSelectZone(e.target.value)}
              className="h-10 px-4 text-[13px] font-medium rounded-[var(--radius-pill)] border cursor-pointer"
              style={{
                backgroundColor: "var(--color-canvas)",
                borderColor: "var(--color-border)",
                color: "var(--color-slate)",
              }}
            >
              {WATERFRONT_ZONES.map((zone) => (
                <option key={zone} value={zone}>
                  {zone}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          className="mt-6 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter venues by cuisine category"
        >
          {CUISINE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={active}
                className="px-4 py-2 text-[13px] font-medium rounded-[var(--radius-pill)] border transition-surface cursor-pointer"
                style={{
                  backgroundColor: active
                    ? "var(--color-slate)"
                    : "var(--color-canvas)",
                  borderColor: active
                    ? "var(--color-slate)"
                    : "var(--color-border)",
                  color: active ? "var(--color-canvas)" : "var(--color-ink)",
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {venues.length === 0 ? (
          <div
            className="mt-10 p-10 text-center rounded-[var(--radius-md)] border"
            style={{
              backgroundColor: "var(--color-canvas)",
              borderColor: "var(--color-border)",
            }}
          >
            <p className="text-[16px]" style={{ color: "var(--color-ink-muted)" }}>
              No venues match that combination. Reset filters to view all eight destinations.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("All");
                onSelectZone("All Zones");
              }}
              className="mt-4 px-5 py-2.5 text-[13px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
              style={{
                backgroundColor: "var(--color-slate)",
                color: "var(--color-canvas)",
              }}
            >
              Show all eight venues
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[repeat(3,minmax(0,1fr))] gap-6 lg:gap-7">
            {venues.map((venue, idx) => (
              <Reveal key={venue.id} delayMs={(idx % 3) * 70} className="flex">
              <article
                className="venue-card flex flex-col w-full rounded-[var(--radius-md)] overflow-hidden border transition-surface"
                style={{
                  backgroundColor: "var(--color-surface-card)",
                  borderColor: "var(--color-border)",
                }}
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={`${venue.name} — ${venue.cuisine}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover venue-card-image transition-surface hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(15, 26, 36, 0.72) 0%, rgba(15, 26, 36, 0.12) 55%, transparent 100%)",
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                    <h3
                      className="text-[26px] font-normal leading-tight"
                      style={{ color: "var(--color-canvas)" }}
                    >
                      {venue.name}
                    </h3>
                    <span
                      className="px-2.5 py-1 text-[11px] font-medium rounded-[var(--radius-pill)] shrink-0"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                        color: "var(--color-slate)",
                      }}
                    >
                      {venue.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <p
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-slate)" }}
                  >
                    {venue.cuisine}
                  </p>
                  <p
                    className="mt-2 text-[14px] leading-relaxed flex-1"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {venue.hook}
                  </p>

                  <div
                    className="mt-4 pt-3.5 border-t flex flex-wrap items-center justify-between gap-2 text-[12px]"
                    style={{
                      borderColor: "var(--color-border)",
                      color: "var(--color-ink-muted)",
                    }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} aria-hidden="true" />
                      {venue.zone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} aria-hidden="true" />
                      {venue.hours}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onReserveVenue(venue)}
                      className="py-2.5 px-3 text-[13px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
                      style={{
                        backgroundColor: "var(--color-teal)",
                        color: "var(--color-teal-ink)",
                      }}
                    >
                      Reserve
                    </button>
                    <button
                      type="button"
                      onClick={() => onExploreMenu(venue)}
                      className="py-2.5 px-3 text-[13px] font-medium rounded-[var(--radius-sm)] border transition-surface cursor-pointer"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-slate)",
                        backgroundColor: "transparent",
                      }}
                    >
                      Explore menu
                    </button>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
