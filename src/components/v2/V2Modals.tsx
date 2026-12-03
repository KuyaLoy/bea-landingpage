"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Clock, MapPin, ShieldCheck, X } from "lucide-react";
import { V2_VENUES, type V2Venue } from "@/data/v2Venues";
import { trackV2Event } from "@/lib/v2Track";

interface V2ReserveModalProps {
  open: boolean;
  initialVenueId?: string;
  onClose: () => void;
}

export function V2ReserveModal({
  open,
  initialVenueId,
  onClose,
}: V2ReserveModalProps) {
  const [venueId, setVenueId] = useState(initialVenueId || V2_VENUES[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [guests, setGuests] = useState("2");
  const [guestName, setGuestName] = useState("");
  const [submittedDemo, setSubmittedDemo] = useState(false);

  useEffect(() => {
    if (initialVenueId) setVenueId(initialVenueId);
  }, [initialVenueId]);

  useEffect(() => {
    if (!open) {
      setSubmittedDemo(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedVenue =
    V2_VENUES.find((v) => v.id === venueId) ?? V2_VENUES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    trackV2Event("reserve_click", { venue: selectedVenue.id, source: "modal_submit" });
    setSubmittedDemo(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-reserve-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close reservation modal"
        onClick={onClose}
        className="fixed inset-0 bg-[#101820]/80 backdrop-blur-sm"
      />
      <div
        className="relative z-10 w-full max-w-lg rounded-[2px] border border-[#F5F1E8]/15 bg-[#151F29] p-7 text-[#FAF8F4] shadow-2xl sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5F1E8]/15 text-[#A39B8E] transition-colors hover:border-[#C5A572] hover:text-[#FAF8F4]"
        >
          <X className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
        </button>

        <span
          className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A572]"
          style={{ fontFamily: "var(--v2-font-body)" }}
        >
          Table Reservation
        </span>
        <h2
          id="v2-reserve-title"
          className="mt-1.5 text-[30px] font-normal leading-tight text-[#FAF8F4]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Reserve at Marsa Al Noor
        </h2>

        {submittedDemo ? (
          <div className="mt-6 rounded-[2px] border border-[#C5A572]/45 bg-[#101820] p-5">
            <p
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Demonstration Notice
            </p>
            <p
              className="mt-2 text-[14px] leading-relaxed text-[#F5F1E8]/85"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Live table availability and SevenRooms/OpenTable booking links are
              pending client integration. Selected request:{" "}
              <strong className="text-[#FAF8F4]">{selectedVenue.name}</strong> for{" "}
              {guests} guests on {date || "your chosen date"} at {time}.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full cursor-pointer rounded-[2px] bg-[#C5A572] py-3 text-[12px] font-medium uppercase tracking-[0.15em] text-[#101820]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="res-venue"
                className="mb-1.5 block text-[12px] text-[#A39B8E]"
              >
                Select Venue
              </label>
              <select
                id="res-venue"
                value={venueId}
                onChange={(e) => setVenueId(e.target.value)}
                className="w-full rounded-[2px] border border-[#F5F1E8]/20 bg-[#101820] px-3.5 py-2.5 text-[14px] text-[#FAF8F4]"
              >
                {V2_VENUES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} — {v.cuisine}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="res-date"
                  className="mb-1.5 block text-[12px] text-[#A39B8E]"
                >
                  Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-[2px] border border-[#F5F1E8]/20 bg-[#101820] px-3 py-2.5 text-[14px] text-[#FAF8F4]"
                />
              </div>
              <div>
                <label
                  htmlFor="res-time"
                  className="mb-1.5 block text-[12px] text-[#A39B8E]"
                >
                  Seating
                </label>
                <select
                  id="res-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-[2px] border border-[#F5F1E8]/20 bg-[#101820] px-3 py-2.5 text-[14px] text-[#FAF8F4]"
                >
                  <option value="13:00">13:00</option>
                  <option value="18:30">18:30</option>
                  <option value="19:30">19:30</option>
                  <option value="20:30">20:30</option>
                  <option value="21:30">21:30</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="res-guests"
                  className="mb-1.5 block text-[12px] text-[#A39B8E]"
                >
                  Guests
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-[2px] border border-[#F5F1E8]/20 bg-[#101820] px-3 py-2.5 text-[14px] text-[#FAF8F4]"
                >
                  {["2", "4", "6", "8", "10+"].map((g) => (
                    <option key={g} value={g}>
                      {g} Guests
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-name"
                className="mb-1.5 block text-[12px] text-[#A39B8E]"
              >
                Guest Name
              </label>
              <input
                id="res-name"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-[2px] border border-[#F5F1E8]/20 bg-[#101820] px-3.5 py-2.5 text-[14px] text-[#FAF8F4] placeholder:text-[#A39B8E]/60"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-[2px] bg-[#C5A572] py-3.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#101820] transition-colors hover:bg-[#D4B888]"
            >
              Continue to Booking Preview
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface V2MenuDrawerProps {
  venue: V2Venue | null;
  onClose: () => void;
  onReserve: (venueId: string) => void;
}

export function V2MenuDrawer({ venue, onClose, onReserve }: V2MenuDrawerProps) {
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
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-menu-title"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close venue menu"
        onClick={onClose}
        className="fixed inset-0 bg-[#101820]/75 backdrop-blur-sm"
      />
      <div
        className="relative z-10 h-full w-full max-w-xl overflow-y-auto border-l border-[#F5F1E8]/12 bg-[#101820] p-7 text-[#FAF8F4] sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close venue menu"
          className="absolute top-6 right-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5F1E8]/15 text-[#A39B8E] hover:border-[#C5A572] hover:text-[#FAF8F4]"
        >
          <X className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
        </button>

        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5A572]">
          {venue.cuisine}
        </span>
        <h2
          id="v2-menu-title"
          className="mt-1.5 text-[34px] font-normal leading-tight text-[#FAF8F4]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {venue.name}
        </h2>

        <div className="mt-4 flex flex-wrap gap-4 text-[12px] text-[#A39B8E]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
            {venue.zone}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
            {venue.hours}
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded-[2px]">
          <img
            src={venue.image}
            alt={venue.name}
            width={800}
            height={500}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <p className="mt-5 text-[14px] leading-relaxed text-[#F5F1E8]/80">
          {venue.editorialDescription}
        </p>

        <div className="mt-8">
          <h3 className="border-b border-[#F5F1E8]/12 pb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A572]">
            Signature Dishes
          </h3>
          <ul className="mt-4 space-y-4">
            {venue.signatureDishes.map((dish) => (
              <li key={dish.name} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] font-medium text-[#FAF8F4]">{dish.name}</p>
                  <p className="text-[12.5px] text-[#A39B8E]">{dish.description}</p>
                </div>
                <span className="shrink-0 text-[13px] text-[#C5A572]">{dish.price}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <h3 className="border-b border-[#F5F1E8]/12 pb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A572]">
            Beverage Highlights
          </h3>
          <ul className="mt-4 space-y-4">
            {venue.signatureDrinks.map((drink) => (
              <li key={drink.name} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] font-medium text-[#FAF8F4]">{drink.name}</p>
                  <p className="text-[12.5px] text-[#A39B8E]">{drink.description}</p>
                </div>
                <span className="shrink-0 text-[13px] text-[#C5A572]">{drink.price}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => {
            const id = venue.id;
            onClose();
            onReserve(id);
          }}
          className="mt-10 w-full cursor-pointer rounded-[2px] bg-[#C5A572] py-4 text-[12px] font-medium uppercase tracking-[0.16em] text-[#101820] transition-colors hover:bg-[#D4B888]"
        >
          Reserve at {venue.name}
        </button>
      </div>
    </div>
  );
}

interface V2PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function V2PrivacyModal({ open, onClose }: V2PrivacyModalProps) {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-privacy-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close privacy policy"
        onClick={onClose}
        className="fixed inset-0 bg-[#101820]/80 backdrop-blur-sm"
      />
      <div
        className="relative z-10 w-full max-w-md rounded-[2px] border border-[#F5F1E8]/15 bg-[#151F29] p-7 text-[#FAF8F4]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close privacy policy"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5F1E8]/15 text-[#A39B8E]"
        >
          <X className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
        </button>
        <ShieldCheck className="h-5 w-5 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
        <h2
          id="v2-privacy-title"
          className="mt-3 text-[26px] font-normal text-[#FAF8F4]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Privacy &amp; Concept Notice
        </h2>
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#A39B8E]">
          Marsa Al Noor is a conceptual luxury hospitality showcase. Enquiry and
          reservation forms operate in preview mode and do not store or transmit
          personal data to third-party servers.
        </p>
      </div>
    </div>
  );
}
