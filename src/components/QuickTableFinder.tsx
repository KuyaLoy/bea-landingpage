"use client";

import { useState } from "react";
import { Calendar, Users, Utensils } from "lucide-react";
import { VENUES } from "@/data/venues";

interface QuickTableFinderProps {
  onFindTable: (selection: {
    venueId: string;
    date: string;
    guests: string;
  }) => void;
}

export function QuickTableFinder({ onFindTable }: QuickTableFinderProps) {
  const [venueId, setVenueId] = useState<string>(VENUES[0].id);
  const [date, setDate] = useState<string>("2026-12-12");
  const [guests, setGuests] = useState<string>("2 Guests");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFindTable({ venueId, date, guests });
  };

  return (
    <section
      aria-label="Quick table finder"
      style={{ backgroundColor: "var(--color-slate)" }}
      className="w-full py-4 border-b"
    >
      <div className="site-container">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 items-end"
        >
          <div className="flex flex-col gap-1.5 min-w-0">
            <label
              htmlFor="finder-venue"
              className="text-[12px] font-medium flex items-center gap-1.5"
              style={{ color: "rgba(255, 255, 255, 0.8)" }}
            >
              <Utensils size={13} aria-hidden="true" />
              Restaurant or lounge
            </label>
            <select
              id="finder-venue"
              value={venueId}
              onChange={(e) => setVenueId(e.target.value)}
              className="h-11 py-0 px-3.5 leading-[42px] text-[14px] rounded-[var(--radius-sm)] border w-full"
              style={{
                backgroundColor: "var(--color-slate-deep)",
                borderColor: "var(--color-border-dark)",
                color: "var(--color-canvas)",
              }}
            >
              {VENUES.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} — {v.cuisine}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label
              htmlFor="finder-date"
              className="text-[12px] font-medium flex items-center gap-1.5"
              style={{ color: "rgba(255, 255, 255, 0.8)" }}
            >
              <Calendar size={13} aria-hidden="true" />
              Date
            </label>
            <input
              id="finder-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border w-full"
              style={{
                backgroundColor: "var(--color-slate-deep)",
                borderColor: "var(--color-border-dark)",
                color: "var(--color-canvas)",
                colorScheme: "dark",
              }}
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label
              htmlFor="finder-guests"
              className="text-[12px] font-medium flex items-center gap-1.5"
              style={{ color: "rgba(255, 255, 255, 0.8)" }}
            >
              <Users size={13} aria-hidden="true" />
              Party size
            </label>
            <select
              id="finder-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="h-11 py-0 px-3.5 leading-[42px] text-[14px] rounded-[var(--radius-sm)] border w-full"
              style={{
                backgroundColor: "var(--color-slate-deep)",
                borderColor: "var(--color-border-dark)",
                color: "var(--color-canvas)",
              }}
            >
              <option value="2 Guests">2 Guests</option>
              <option value="4 Guests">4 Guests</option>
              <option value="6 Guests">6 Guests</option>
              <option value="8+ Private Table">8+ Private Table</option>
            </select>
          </div>

          <button
            type="submit"
            className="h-11 px-6 w-full lg:w-auto text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: "var(--color-teal)",
              color: "var(--color-teal-ink)",
            }}
          >
            Find a table
          </button>
        </form>
      </div>
    </section>
  );
}
