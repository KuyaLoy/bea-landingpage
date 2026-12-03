"use client";

import { useMemo, useState } from "react";
import {
  CuisineCategory,
  VENUES,
  Venue,
} from "@/data/venues";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { QuickTableFinder } from "@/components/QuickTableFinder";
import { SeasonalFeature } from "@/components/SeasonalFeature";
import { VenueGrid } from "@/components/VenueGrid";
import { ReservationModal } from "@/components/ReservationModal";
import { MenuDrawer } from "@/components/MenuDrawer";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CuisineCategory>("All");
  const [selectedZone, setSelectedZone] = useState<string>("All Zones");

  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveVenue, setReserveVenue] = useState<Venue | null>(null);
  const [reserveDate, setReserveDate] = useState<string>("2026-12-12");
  const [reserveGuests, setReserveGuests] = useState<string>("2 Guests");

  const [drawerVenue, setDrawerVenue] = useState<Venue | null>(null);

  const filteredVenues = useMemo(() => {
    return VENUES.filter((v) => {
      const catMatch =
        selectedCategory === "All" || v.category === selectedCategory;
      const zoneMatch =
        selectedZone === "All Zones" || v.zone === selectedZone;
      return catMatch && zoneMatch;
    });
  }, [selectedCategory, selectedZone]);

  const handleOpenReserve = (venue: Venue | null = null) => {
    setReserveVenue(venue ?? VENUES[0]);
    setReserveOpen(true);
  };

  const handleFinderSubmit = (selection: {
    venueId: string;
    date: string;
    guests: string;
  }) => {
    const found = VENUES.find((v) => v.id === selection.venueId) ?? VENUES[0];
    setReserveVenue(found);
    setReserveDate(selection.date);
    setReserveGuests(selection.guests);
    setReserveOpen(true);
  };

  const scrollToVenues = () => {
    const el = document.getElementById("venues");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenReserve={() => handleOpenReserve(null)} />
      <main className="flex-1">
        <HeroSection
          onExploreClick={scrollToVenues}
          onReserveClick={() => handleOpenReserve(null)}
        />
        <QuickTableFinder onFindTable={handleFinderSubmit} />
        <SeasonalFeature onReserveClick={() => handleOpenReserve(VENUES[1])} />
        <VenueGrid
          venues={filteredVenues}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
          onReserveVenue={(venue) => handleOpenReserve(venue)}
          onExploreMenu={(venue) => setDrawerVenue(venue)}
        />

        <section
          id="private-dining"
          className="py-16 md:py-20"
          style={{ backgroundColor: "var(--color-canvas)" }}
        >
          <div className="site-container">
            <div
              className="p-8 sm:p-12 rounded-[var(--radius-md)] border flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              style={{
                backgroundColor: "var(--color-sand)",
                borderColor: "var(--color-border)",
              }}
            >
              <div className="max-w-xl">
                <h2
                  className="text-[32px] sm:text-[38px] font-light leading-[1.15]"
                  style={{ color: "var(--color-slate)" }}
                >
                  Private dining & waterfront buyouts
                </h2>
                <p
                  className="mt-3 text-[15px] leading-relaxed"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  Host intimate chef&apos;s-counter dinners for 12 guests or full terrace receptions for up to 180 along Dubai Marina.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenReserve(VENUES[6])}
                  className="px-6 py-3.5 text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-slate)",
                    color: "var(--color-canvas)",
                  }}
                >
                  Inquire for events
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <ReservationModal
        isOpen={reserveOpen}
        initialVenue={reserveVenue}
        initialDate={reserveDate}
        initialGuests={reserveGuests}
        onClose={() => setReserveOpen(false)}
      />

      <MenuDrawer
        venue={drawerVenue}
        onClose={() => setDrawerVenue(null)}
        onReserve={(venue) => handleOpenReserve(venue)}
      />
    </div>
  );
}
