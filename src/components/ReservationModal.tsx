"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { VENUES, Venue } from "@/data/venues";

interface ReservationModalProps {
  isOpen: boolean;
  initialVenue: Venue | null;
  initialDate?: string;
  initialGuests?: string;
  onClose: () => void;
}

const TIME_SLOTS = ["18:30", "19:30", "20:30", "21:30", "22:00"];
const SEATING_OPTIONS = [
  "Waterfront Terrace",
  "Indoor Dining",
  "Chef's Counter",
  "Private Cabana",
];

export function ReservationModal({
  isOpen,
  initialVenue,
  initialDate = "2026-12-12",
  initialGuests = "2 Guests",
  onClose,
}: ReservationModalProps) {
  const [venueId, setVenueId] = useState<string>(
    initialVenue?.id ?? VENUES[0].id
  );
  const [date, setDate] = useState<string>(initialDate);
  const [time, setTime] = useState<string>("19:30");
  const [seating, setSeating] = useState<string>("Waterfront Terrace");
  const [guests, setGuests] = useState<string>(initialGuests);
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [confirmed, setConfirmed] = useState<boolean>(false);

  useEffect(() => {
    if (initialVenue) setVenueId(initialVenue.id);
    if (initialDate) setDate(initialDate);
    if (initialGuests) setGuests(initialGuests);
    setConfirmed(false);
  }, [initialVenue, initialDate, initialGuests, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedVenue = VENUES.find((v) => v.id === venueId) ?? VENUES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "var(--color-scrim-strong)" }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[var(--radius-md)] p-6 sm:p-8 shadow-xl relative max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: "var(--color-canvas)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation dialog"
          className="absolute top-4 right-4 p-2 rounded-[var(--radius-sm)] cursor-pointer"
          style={{ color: "var(--color-ink-muted)" }}
        >
          <X size={20} />
        </button>

        {confirmed ? (
          <div className="py-4 text-center">
            <div
              className="mx-auto w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: "var(--color-sand)",
                color: "var(--color-slate)",
              }}
            >
              <CheckCircle2 size={26} />
            </div>
            <h3
              id="reserve-modal-title"
              className="mt-4 text-[30px] font-normal"
              style={{ color: "var(--color-slate)" }}
            >
              Table request received
            </h3>
            <p
              className="mt-2 text-[14px] leading-relaxed"
              style={{ color: "var(--color-ink-muted)" }}
            >
              We are holding a priority request for{" "}
              <strong style={{ color: "var(--color-ink)" }}>
                {selectedVenue.name}
              </strong>{" "}
              ({seating}) on {date} at {time} for {guests}. Our concierge will confirm via WhatsApp or SMS shortly.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/97145550192?text=${encodeURIComponent(
                  `Hello Concierge, confirming table request for ${selectedVenue.name} (${seating}) on ${date} at ${time} for ${guests}. Name: ${guestName}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium rounded-[var(--radius-sm)]"
                style={{
                  backgroundColor: "var(--color-teal)",
                  color: "var(--color-teal-ink)",
                }}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-[14px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
                style={{
                  backgroundColor: "var(--color-slate)",
                  color: "var(--color-canvas)",
                }}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3
              id="reserve-modal-title"
              className="text-[30px] font-normal leading-tight pr-8"
              style={{ color: "var(--color-slate)" }}
            >
              Reserve a table
            </h3>
            <p
              className="mt-1.5 text-[14px]"
              style={{ color: "var(--color-ink-muted)" }}
            >
              Direct booking across all eight Marsa Al Noor destinations.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="modal-venue"
                  className="text-[13px] font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Destination
                </label>
                <select
                  id="modal-venue"
                  value={venueId}
                  onChange={(e) => setVenueId(e.target.value)}
                  className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                  style={{
                    borderColor: "var(--color-border)",
                    backgroundColor: "var(--color-canvas)",
                    color: "var(--color-ink)",
                  }}
                >
                  {VENUES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} — {v.zone}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-date"
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-11 px-3 text-[14px] rounded-[var(--radius-sm)] border"
                    style={{
                      borderColor: "var(--color-border)",
                      color: "var(--color-ink)",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-guests"
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Guests
                  </label>
                  <select
                    id="modal-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-11 px-3 text-[14px] rounded-[var(--radius-sm)] border"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-canvas)",
                      color: "var(--color-ink)",
                    }}
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ Private Table">8+ Private Table</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[13px] font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Preferred time
                </span>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        aria-pressed={active}
                        className="px-3.5 py-1.5 text-[13px] font-medium rounded-[var(--radius-pill)] border transition-surface cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? "var(--color-slate)"
                            : "var(--color-canvas)",
                          borderColor: active
                            ? "var(--color-slate)"
                            : "var(--color-border)",
                          color: active
                            ? "var(--color-canvas)"
                            : "var(--color-ink)",
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span
                  className="text-[13px] font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Seating preference
                </span>
                <div className="flex flex-wrap gap-2">
                  {SEATING_OPTIONS.map((opt) => {
                    const active = seating === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSeating(opt)}
                        aria-pressed={active}
                        className="px-3 py-1.5 text-[12px] font-medium rounded-[var(--radius-pill)] border transition-surface cursor-pointer"
                        style={{
                          backgroundColor: active
                            ? "var(--color-sand)"
                            : "var(--color-canvas)",
                          borderColor: active
                            ? "var(--color-gold)"
                            : "var(--color-border)",
                          color: "var(--color-slate)",
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-name"
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Full name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="e.g. Layla Al Mansoori"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                    style={{
                      borderColor: "var(--color-border)",
                      color: "var(--color-ink)",
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="modal-phone"
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Mobile or WhatsApp
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    placeholder="+971 50 000 0000"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                    style={{
                      borderColor: "var(--color-border)",
                      color: "var(--color-ink)",
                    }}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="modal-notes"
                  className="text-[13px] font-medium"
                  style={{ color: "var(--color-ink)" }}
                >
                  Dietary or celebration notes (optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  placeholder="Anniversary, allergies, high chair..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="p-3 text-[14px] rounded-[var(--radius-sm)] border resize-none"
                  style={{
                    borderColor: "var(--color-border)",
                    color: "var(--color-ink)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="mt-1 h-12 text-[14px] font-medium rounded-[var(--radius-sm)] transition-surface cursor-pointer"
                style={{
                  backgroundColor: "var(--color-teal)",
                  color: "var(--color-teal-ink)",
                }}
              >
                Confirm table request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
