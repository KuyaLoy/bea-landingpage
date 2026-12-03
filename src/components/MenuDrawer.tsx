"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, MapPin, Sparkles, X } from "lucide-react";
import { Venue } from "@/data/venues";

interface MenuDrawerProps {
  venue: Venue | null;
  onClose: () => void;
  onReserve: (venue: Venue) => void;
}

type DrawerTab = "plates" | "bar" | "details";

export function MenuDrawer({ venue, onClose, onReserve }: MenuDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("plates");

  useEffect(() => {
    setActiveTab("plates");
  }, [venue]);

  useEffect(() => {
    if (!venue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [venue, onClose]);

  if (!venue) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: "var(--color-scrim-strong)" }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-venue-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full overflow-y-auto p-6 sm:p-8 flex flex-col"
        style={{ backgroundColor: "var(--color-canvas)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="drawer-venue-title"
              className="text-[32px] font-normal leading-tight"
              style={{ color: "var(--color-slate)" }}
            >
              {venue.name}
            </h3>
            <p
              className="mt-1 text-[14px] font-medium"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {venue.cuisine}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close venue menu drawer"
            className="p-2 rounded-[var(--radius-sm)] cursor-pointer"
            style={{ color: "var(--color-ink-muted)" }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="relative w-full aspect-[16/10] mt-5 rounded-[var(--radius-md)] overflow-hidden shrink-0">
          <Image
            src={venue.image}
            alt={venue.name}
            fill
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover"
          />
        </div>

        <div
          className="mt-5 grid grid-cols-3 gap-1.5 p-1 rounded-[var(--radius-sm)]"
          style={{ backgroundColor: "var(--color-sand)" }}
          role="tablist"
          aria-label="Venue menu sections"
        >
          {(
            [
              { id: "plates", label: "Signature plates" },
              { id: "bar", label: "From the bar" },
              { id: "details", label: "Venue details" },
            ] as const
          ).map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className="py-2 px-2 text-[12px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
                style={{
                  backgroundColor: selected
                    ? "var(--color-canvas)"
                    : "transparent",
                  color: selected
                    ? "var(--color-slate)"
                    : "var(--color-ink-muted)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex-1">
          {activeTab === "plates" && (
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              {venue.signatureDishes.map((dish) => (
                <li
                  key={dish.name}
                  className="flex justify-between gap-4 pb-3.5 border-b"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <div>
                    <p
                      className="text-[14px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {dish.name}
                    </p>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--color-ink-muted)" }}
                    >
                      {dish.description}
                    </p>
                  </div>
                  <span
                    className="text-[13px] font-medium shrink-0"
                    style={{ color: "var(--color-slate)" }}
                  >
                    {dish.price}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === "bar" && (
            <ul className="flex flex-col gap-4 list-none p-0 m-0">
              {venue.signatureDrinks.map((drink) => (
                <li
                  key={drink.name}
                  className="flex justify-between gap-4 pb-3.5 border-b"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <div>
                    <p
                      className="text-[14px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {drink.name}
                    </p>
                    <p
                      className="mt-0.5 text-[13px]"
                      style={{ color: "var(--color-ink-muted)" }}
                    >
                      {drink.description}
                    </p>
                  </div>
                  <span
                    className="text-[13px] font-medium shrink-0"
                    style={{ color: "var(--color-slate)" }}
                  >
                    {drink.price}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === "details" && (
            <div>
              <p
                className="text-[14px] leading-relaxed"
                style={{ color: "var(--color-ink-muted)" }}
              >
                {venue.description}
              </p>
              <div
                className="mt-5 p-4 rounded-[var(--radius-sm)] grid grid-cols-2 gap-3 text-[12px]"
                style={{ backgroundColor: "var(--color-sand)" }}
              >
                <div>
                  <span
                    className="block font-medium"
                    style={{ color: "var(--color-slate)" }}
                  >
                    Setting
                  </span>
                  <span
                    className="mt-0.5 inline-flex items-center gap-1"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    <MapPin size={12} aria-hidden="true" /> {venue.zone}
                  </span>
                </div>
                <div>
                  <span
                    className="block font-medium"
                    style={{ color: "var(--color-slate)" }}
                  >
                    Hours
                  </span>
                  <span
                    className="mt-0.5 inline-flex items-center gap-1"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    <Clock size={12} aria-hidden="true" /> {venue.hours}
                  </span>
                </div>
                <div>
                  <span
                    className="block font-medium"
                    style={{ color: "var(--color-slate)" }}
                  >
                    Dress code
                  </span>
                  <span
                    className="mt-0.5 inline-flex items-center gap-1"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    <Sparkles size={12} aria-hidden="true" /> {venue.dressCode}
                  </span>
                </div>
                <div>
                  <span
                    className="block font-medium"
                    style={{ color: "var(--color-slate)" }}
                  >
                    Average spend
                  </span>
                  <span
                    className="mt-0.5 block"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {venue.priceRange}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onReserve(venue);
            }}
            className="w-full py-3.5 text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
            style={{
              backgroundColor: "var(--color-teal)",
              color: "var(--color-teal-ink)",
            }}
          >
            Reserve a table at {venue.name}
          </button>
        </div>
      </div>
    </div>
  );
}
