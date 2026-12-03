"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import {
  CUISINE_CATEGORIES,
  CuisineCategory,
  VENUES,
  Venue,
} from "@/data/venues";
import { SplitRevealText } from "@/components/v2/SplitRevealText";
import { ReservationModal } from "@/components/ReservationModal";
import { MenuDrawer } from "@/components/MenuDrawer";
import { PrivateDiningSection } from "@/components/PrivateDiningSection";

export function V2Showcase() {
  const [activeAccordion, setActiveAccordion] = useState<string>(VENUES[0].id);
  const [selectedCategory, setSelectedCategory] =
    useState<CuisineCategory>("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveVenue, setReserveVenue] = useState<Venue | null>(VENUES[0]);
  const [drawerVenue, setDrawerVenue] = useState<Venue | null>(null);

  const filteredVenues = useMemo(() => {
    return VENUES.filter(
      (v) => selectedCategory === "All" || v.category === selectedCategory
    );
  }, [selectedCategory]);

  const handleOpenReserve = (venue: Venue | null = null) => {
    setReserveVenue(venue ?? VENUES[0]);
    setReserveOpen(true);
  };

  const marqueeItems = [
    "Eight waterfront culinary destinations",
    "Dubai Marina & Palm Crescent",
    "Private dining & yacht pier arrivals",
    "Concierge table reservations",
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--color-obsidian)",
        color: "var(--color-ivory)",
      }}
    >
      {/* Top Champagne Marquee */}
      <div
        className="w-full overflow-hidden py-2 border-b text-[12px] font-medium"
        style={{
          backgroundColor: "var(--color-obsidian-elevated)",
          borderColor: "var(--color-border-obsidian)",
          color: "var(--color-champagne)",
        }}
        aria-label="Collection highlights"
      >
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (text, idx) => (
              <span key={idx} className="mx-8 whitespace-nowrap">
                {text}
              </span>
            )
          )}
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-3 z-40 px-4 sm:px-6 pointer-events-none">
        <div
          className="max-w-[1240px] mx-auto px-5 h-[64px] rounded-[var(--radius-pill)] border flex items-center justify-between pointer-events-auto"
          style={{
            backgroundColor: "var(--color-glass-dark)",
            borderColor: "var(--color-border-obsidian)",
            backdropFilter: "blur(14px)",
          }}
        >
          <Link
            href="/v2"
            className="flex items-center gap-2.5 no-underline"
            style={{ color: "var(--color-ivory)" }}
          >
            <Sparkles
              size={18}
              style={{ color: "var(--color-champagne)" }}
              aria-hidden="true"
            />
            <span
              className="text-[21px] font-normal tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Marsa Al Noor
            </span>
          </Link>

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Concept II navigation"
          >
            <a
              href="#destinations"
              className="text-[13px] font-medium whitespace-nowrap transition-surface hover:opacity-75"
              style={{ color: "var(--color-ivory)" }}
            >
              Destinations
            </a>
            <a
              href="#philosophy"
              className="text-[13px] font-medium whitespace-nowrap transition-surface hover:opacity-75"
              style={{ color: "var(--color-ivory)" }}
            >
              Philosophy
            </a>
            <a
              href="#directory"
              className="text-[13px] font-medium whitespace-nowrap transition-surface hover:opacity-75"
              style={{ color: "var(--color-ivory)" }}
            >
              Directory
            </a>
            <a
              href="#private-dining"
              className="text-[13px] font-medium whitespace-nowrap transition-surface hover:opacity-75"
              style={{ color: "var(--color-ivory)" }}
            >
              Private dining
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/"
              className="px-3.5 py-1.5 text-[12px] font-medium rounded-[var(--radius-pill)] border transition-surface hover:opacity-85 whitespace-nowrap"
              style={{
                borderColor: "var(--color-border-obsidian)",
                color: "var(--color-ivory-muted)",
              }}
            >
              Concept I
            </Link>
            <button
              type="button"
              onClick={() => handleOpenReserve(null)}
              className="inline-flex items-center gap-2 pl-4 pr-2 py-1.5 text-[13px] font-medium rounded-[var(--radius-pill)] transition-surface cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: "var(--color-champagne)",
                color: "var(--color-champagne-ink)",
              }}
            >
              Reserve
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: "var(--color-obsidian)",
                  color: "var(--color-champagne)",
                }}
              >
                <ArrowRight size={13} aria-hidden="true" />
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full cursor-pointer"
            style={{ color: "var(--color-ivory)" }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            className="lg:hidden max-w-[1240px] mx-auto mt-2 p-5 rounded-[var(--radius-md)] border flex flex-col gap-3.5 pointer-events-auto"
            style={{
              backgroundColor: "var(--color-obsidian-elevated)",
              borderColor: "var(--color-border-obsidian)",
            }}
          >
            <a
              href="#destinations"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[15px] font-medium"
              style={{ color: "var(--color-ivory)" }}
            >
              Destinations
            </a>
            <a
              href="#philosophy"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[15px] font-medium"
              style={{ color: "var(--color-ivory)" }}
            >
              Philosophy
            </a>
            <a
              href="#directory"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[15px] font-medium"
              style={{ color: "var(--color-ivory)" }}
            >
              Directory
            </a>
            <a
              href="#private-dining"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[15px] font-medium"
              style={{ color: "var(--color-ivory)" }}
            >
              Private dining
            </a>
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[14px] font-medium py-2 px-3 rounded-[var(--radius-sm)] border text-center"
              style={{
                borderColor: "var(--color-border-obsidian)",
                color: "var(--color-champagne)",
              }}
            >
              Switch to Concept I
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenReserve(null);
              }}
              className="w-full py-3 text-[14px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
              style={{
                backgroundColor: "var(--color-champagne)",
                color: "var(--color-champagne-ink)",
              }}
            >
              Reserve a table
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Cinematic Hero */}
        <section
          className="relative -mt-[76px] pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden flex items-end"
          style={{ minHeight: "min(86vh, 780px)" }}
        >
          <Image
            src="/images/hero-waterfront.jpg"
            alt="Marsa Al Noor waterfront dining promenade at twilight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(11, 13, 16, 0.92) 0%, rgba(11, 13, 16, 0.52) 55%, rgba(11, 13, 16, 0.42) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="site-container relative z-10">
            <div className="max-w-3xl">
              <SplitRevealText
                as="h1"
                immediate
                text="Dubai dining, composed along the water"
                className="text-[42px] sm:text-[58px] lg:text-[72px] font-light leading-[1.03] tracking-[-0.02em]"
                style={{ color: "var(--color-ivory)" }}
              />
              <p
                className="mt-5 text-[16px] sm:text-[18px] leading-relaxed max-w-xl"
                style={{ color: "var(--color-ivory-muted)" }}
              >
                Eight signature kitchens, beach clubs, and sky lounges curated for golden-hour dining and private waterfront gatherings.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenReserve(null)}
                  className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
                  style={{
                    backgroundColor: "var(--color-ivory)",
                    color: "var(--color-obsidian)",
                  }}
                >
                  Reserve your table
                  <span
                    className="w-8 h-8 rounded-[var(--radius-sm)] flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--color-champagne)",
                      color: "var(--color-champagne-ink)",
                    }}
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </button>
                <a
                  href="#destinations"
                  className="px-6 py-3.5 text-[14px] font-medium rounded-[var(--radius-sm)] border transition-surface hover:opacity-80"
                  style={{
                    borderColor: "var(--color-border-obsidian)",
                    color: "var(--color-ivory)",
                  }}
                >
                  Explore eight venues
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 8-Column Expandable Destinations Accordion (Desktop) */}
        <section
          id="destinations"
          className="py-16 md:py-24"
          style={{ backgroundColor: "var(--color-obsidian)" }}
          aria-label="Interactive venue showcase"
        >
          <div className="site-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <SplitRevealText
                  as="h2"
                  text="Signature destinations, curated individually"
                  className="text-[34px] sm:text-[46px] font-light leading-[1.08]"
                  style={{ color: "var(--color-ivory)" }}
                />
              </div>
              <p
                className="text-[14px] max-w-sm leading-relaxed"
                style={{ color: "var(--color-ivory-muted)" }}
              >
                Hover or select any destination to preview its atmosphere, signature plates, and direct table availability.
              </p>
            </div>

            {/* Desktop Expandable 8-Column Accordion */}
            <div className="hidden lg:flex gap-2.5 h-[520px]">
              {VENUES.map((venue, index) => {
                const isActive = activeAccordion === venue.id;
                return (
                  <div
                    key={venue.id}
                    onMouseEnter={() => setActiveAccordion(venue.id)}
                    onFocus={() => setActiveAccordion(venue.id)}
                    onClick={() => setActiveAccordion(venue.id)}
                    tabIndex={0}
                    role="button"
                    aria-expanded={isActive}
                    aria-label={`${venue.name} — ${venue.cuisine}`}
                    className="accordion-panel relative overflow-hidden rounded-[var(--radius-md)] border cursor-pointer flex flex-col justify-between p-5"
                    style={{
                      flexGrow: isActive ? 3.8 : 1,
                      flexBasis: 0,
                      borderColor: isActive
                        ? "var(--color-champagne)"
                        : "var(--color-border-obsidian)",
                      backgroundColor: "var(--color-obsidian-card)",
                    }}
                  >
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      sizes="(max-width: 1280px) 40vw, 33vw"
                      className="object-cover"
                    />
                    <div
                      className="accordion-scrim absolute inset-0"
                      style={{
                        background: isActive
                          ? "linear-gradient(to top, rgba(11, 13, 16, 0.9) 0%, rgba(11, 13, 16, 0.25) 55%, rgba(11, 13, 16, 0.35) 100%)"
                          : "rgba(11, 13, 16, 0.68)",
                      }}
                      aria-hidden="true"
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="text-[12px] font-medium"
                        style={{ color: "var(--color-champagne)" }}
                      >
                        0{index + 1}
                      </span>
                      {isActive && (
                        <span
                          className="px-2.5 py-1 text-[11px] font-medium rounded-[var(--radius-pill)]"
                          style={{
                            backgroundColor: "var(--color-glass-dark)",
                            color: "var(--color-ivory)",
                          }}
                        >
                          {venue.zone}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10">
                      <h3
                        className="text-[26px] font-normal leading-tight"
                        style={{ color: "var(--color-ivory)" }}
                      >
                        {venue.name}
                      </h3>
                      {isActive ? (
                        <div className="mt-2.5">
                          <p
                            className="text-[13px] font-medium"
                            style={{ color: "var(--color-champagne)" }}
                          >
                            {venue.cuisine}
                          </p>
                          <p
                            className="mt-1.5 text-[13px] leading-relaxed line-clamp-2"
                            style={{ color: "var(--color-ivory-muted)" }}
                          >
                            {venue.hook}
                          </p>
                          <div className="mt-4 flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenReserve(venue);
                              }}
                              className="px-4 py-2 text-[12px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
                              style={{
                                backgroundColor: "var(--color-champagne)",
                                color: "var(--color-champagne-ink)",
                              }}
                            >
                              Reserve
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDrawerVenue(venue);
                              }}
                              className="px-4 py-2 text-[12px] font-medium rounded-[var(--radius-sm)] border cursor-pointer"
                              style={{
                                borderColor: "var(--color-border-obsidian)",
                                color: "var(--color-ivory)",
                                backgroundColor: "var(--color-glass-dark)",
                              }}
                            >
                              Menu
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p
                          className="mt-1 text-[12px] truncate"
                          style={{ color: "var(--color-ivory-muted)" }}
                        >
                          {venue.category}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tablet & Mobile Clean Responsive Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-5">
              {VENUES.map((venue, index) => (
                <article
                  key={venue.id}
                  className="rounded-[var(--radius-md)] overflow-hidden border flex flex-col"
                  style={{
                    backgroundColor: "var(--color-obsidian-card)",
                    borderColor: "var(--color-border-obsidian)",
                  }}
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between text-[12px]">
                      <span style={{ color: "var(--color-champagne)" }}>
                        0{index + 1} · {venue.zone}
                      </span>
                      <span style={{ color: "var(--color-ivory-muted)" }}>
                        {venue.hours}
                      </span>
                    </div>
                    <h3
                      className="mt-2 text-[26px] font-normal"
                      style={{ color: "var(--color-ivory)" }}
                    >
                      {venue.name}
                    </h3>
                    <p
                      className="mt-1 text-[13px] font-medium"
                      style={{ color: "var(--color-champagne)" }}
                    >
                      {venue.cuisine}
                    </p>
                    <p
                      className="mt-2 text-[14px] leading-relaxed flex-1"
                      style={{ color: "var(--color-ivory-muted)" }}
                    >
                      {venue.hook}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleOpenReserve(venue)}
                        className="py-2.5 text-[13px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
                        style={{
                          backgroundColor: "var(--color-champagne)",
                          color: "var(--color-champagne-ink)",
                        }}
                      >
                        Reserve
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerVenue(venue)}
                        className="py-2.5 text-[13px] font-medium rounded-[var(--radius-sm)] border cursor-pointer"
                        style={{
                          borderColor: "var(--color-border-obsidian)",
                          color: "var(--color-ivory)",
                        }}
                      >
                        Menu
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Warm Ivory Contrast Editorial Band */}
        <section
          id="philosophy"
          className="py-16 md:py-24 rounded-t-[24px] sm:rounded-t-[36px]"
          style={{
            backgroundColor: "var(--color-ivory)",
            color: "var(--color-obsidian)",
          }}
        >
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-center">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)]">
                <Image
                  src="/images/seasonal-winter.jpg"
                  alt="Evening dining along the Dubai Marina terrace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div>
                <div
                  className="w-12 h-[2px] mb-5"
                  style={{ backgroundColor: "var(--color-champagne)" }}
                  aria-hidden="true"
                />
                <SplitRevealText
                  as="h2"
                  text="Part culinary theatre, part sanctuary by the sea"
                  className="text-[34px] sm:text-[44px] font-light leading-[1.1]"
                  style={{ color: "var(--color-obsidian)" }}
                />
                <p
                  className="mt-5 text-[16px] leading-relaxed"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  Every venue at Marsa Al Noor is designed around natural light, open-hearth craft, and unhurried waterfront hospitality—from morning patisserie in the garden pavilion to midnight mixology 34 floors above the marina.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t" style={{ borderColor: "var(--color-border)" }}>
                  <div>
                    <p
                      className="text-[28px] font-light"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      8
                    </p>
                    <p className="text-[12px]" style={{ color: "var(--color-ink-muted)" }}>
                      Signature venues
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-[28px] font-light"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      300m
                    </p>
                    <p className="text-[12px]" style={{ color: "var(--color-ink-muted)" }}>
                      Private waterfront
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-[28px] font-light"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      30 min
                    </p>
                    <p className="text-[12px]" style={{ color: "var(--color-ink-muted)" }}>
                      Concierge response
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filterable Obsidian Directory */}
        <section
          id="directory"
          className="py-16 md:py-24"
          style={{ backgroundColor: "var(--color-obsidian-elevated)" }}
        >
          <div className="site-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: "var(--color-border-obsidian)" }}>
              <div>
                <SplitRevealText
                  as="h2"
                  text="Filter by mood & cuisine"
                  className="text-[32px] sm:text-[42px] font-light leading-[1.1]"
                  style={{ color: "var(--color-ivory)" }}
                />
              </div>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter Concept II venues by cuisine"
              >
                {CUISINE_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className="px-4 py-2 text-[13px] font-medium rounded-[var(--radius-pill)] border transition-surface cursor-pointer"
                      style={{
                        backgroundColor: active
                          ? "var(--color-champagne)"
                          : "transparent",
                        borderColor: active
                          ? "var(--color-champagne)"
                          : "var(--color-border-obsidian)",
                        color: active
                          ? "var(--color-champagne-ink)"
                          : "var(--color-ivory)",
                      }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[repeat(4,minmax(0,1fr))] gap-5">
              {filteredVenues.map((venue) => (
                <article
                  key={venue.id}
                  className="venue-card rounded-[var(--radius-md)] overflow-hidden border flex flex-col transition-surface"
                  style={{
                    backgroundColor: "var(--color-obsidian-card)",
                    borderColor: "var(--color-border-obsidian)",
                  }}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={venue.image}
                      alt={`${venue.name} — ${venue.cuisine}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3
                      className="text-[24px] font-normal"
                      style={{ color: "var(--color-ivory)" }}
                    >
                      {venue.name}
                    </h3>
                    <p
                      className="mt-0.5 text-[12px] font-medium"
                      style={{ color: "var(--color-champagne)" }}
                    >
                      {venue.cuisine}
                    </p>
                    <p
                      className="mt-2 text-[13px] leading-relaxed flex-1"
                      style={{ color: "var(--color-ivory-muted)" }}
                    >
                      {venue.hook}
                    </p>
                    <div
                      className="mt-3 pt-3 border-t flex items-center justify-between text-[11px]"
                      style={{
                        borderColor: "var(--color-border-obsidian)",
                        color: "var(--color-ivory-muted)",
                      }}
                    >
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} aria-hidden="true" />
                        {venue.zone}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={11} aria-hidden="true" />
                        {venue.hours}
                      </span>
                    </div>
                    <div className="mt-3.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenReserve(venue)}
                        className="py-2 text-[12px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
                        style={{
                          backgroundColor: "var(--color-champagne)",
                          color: "var(--color-champagne-ink)",
                        }}
                      >
                        Reserve
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerVenue(venue)}
                        className="py-2 text-[12px] font-medium rounded-[var(--radius-sm)] border cursor-pointer"
                        style={{
                          borderColor: "var(--color-border-obsidian)",
                          color: "var(--color-ivory)",
                        }}
                      >
                        Menu
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Lead Capture Section (Reusing PrivateDiningSection) */}
        <PrivateDiningSection />
      </main>

      {/* Footer */}
      <footer
        className="py-10 border-t"
        style={{
          backgroundColor: "var(--color-obsidian)",
          borderColor: "var(--color-border-obsidian)",
        }}
      >
        <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <p style={{ color: "var(--color-ivory-muted)" }}>
            © 2026 Marsa Al Noor Waterfront Dining Collection · Dubai Marina
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="underline underline-offset-4"
              style={{ color: "var(--color-champagne)" }}
            >
              View Concept I
            </Link>
            <a
              href="#private-dining"
              className="hover:underline"
              style={{ color: "var(--color-ivory-muted)" }}
            >
              Private Dining
            </a>
          </div>
        </div>
      </footer>

      {/* Persistent Floating Concierge Pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <button
          type="button"
          onClick={() => handleOpenReserve(null)}
          className="pointer-events-auto inline-flex items-center gap-2.5 px-5 py-2.5 text-[13px] font-medium rounded-[var(--radius-pill)] border shadow-lg transition-surface cursor-pointer"
          style={{
            backgroundColor: "var(--color-glass-dark)",
            borderColor: "var(--color-champagne)",
            color: "var(--color-ivory)",
            backdropFilter: "blur(12px)",
          }}
        >
          <MessageCircle
            size={15}
            style={{ color: "var(--color-champagne)" }}
            aria-hidden="true"
          />
          Concierge &amp; table reservations
        </button>
      </div>

      <ReservationModal
        isOpen={reserveOpen}
        initialVenue={reserveVenue}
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
