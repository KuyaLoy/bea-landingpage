"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { VENUES } from "@/data/venues";

export function PrivateDiningSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [venueId, setVenueId] = useState(VENUES[6].id);
  const [eventType, setEventType] = useState("Private Waterfront Dinner (12–30 Guests)");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="private-dining"
      className="py-16 md:py-24"
      style={{ backgroundColor: "var(--color-canvas)" }}
      aria-label="Private dining and VIP concierge inquiries"
    >
      <div className="site-container">
        <div
          className="rounded-[var(--radius-md)] border overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
          style={{
            backgroundColor: "var(--color-sand)",
            borderColor: "var(--color-border)",
          }}
        >
          <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div
                className="w-12 h-[2px] mb-5"
                style={{ backgroundColor: "var(--color-gold)" }}
                aria-hidden="true"
              />
              <h2
                className="text-[32px] sm:text-[40px] font-light leading-[1.12]"
                style={{ color: "var(--color-slate)" }}
              >
                Private dining &amp; waterfront buyouts
              </h2>
              <p
                className="mt-4 text-[15px] leading-relaxed max-w-md"
                style={{ color: "var(--color-ink-muted)" }}
              >
                Host intimate chef&apos;s-counter dinners for 12 guests, corporate sunset receptions, or full terrace buyouts for up to 180 along Dubai Marina.
              </p>

              <ul
                className="mt-6 flex flex-col gap-2.5 text-[14px] list-none p-0 m-0"
                style={{ color: "var(--color-slate)" }}
              >
                <li>Dedicated events sommelier &amp; bespoke tasting menus</li>
                <li>Private marina pier arrivals &amp; valet coordination</li>
                <li>Response from our Dubai concierge within 30 minutes</li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t" style={{ borderColor: "var(--color-border)" }}>
              <a
                href="https://wa.me/97145550192?text=Hello%20Marsa%20Al%20Noor%20Concierge%2C%20I%20would%20like%20to%20inquire%20about%20a%20private%20dining%20reservation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-medium underline underline-offset-4 transition-surface hover:opacity-75"
                style={{ color: "var(--color-slate)" }}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Chat directly with WhatsApp Concierge
              </a>
            </div>
          </div>

          <div
            className="p-8 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l"
            style={{
              backgroundColor: "var(--color-canvas)",
              borderColor: "var(--color-border)",
            }}
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--color-sand)",
                    color: "var(--color-slate)",
                  }}
                >
                  <CheckCircle2 size={26} />
                </div>
                <h3
                  className="mt-4 text-[28px] font-normal"
                  style={{ color: "var(--color-slate)" }}
                >
                  Concierge inquiry received
                </h3>
                <p
                  className="mt-2 text-[14px] max-w-sm leading-relaxed"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  Thank you, {name}. Our private events team will reach out via {contact} with tailored venue availability and menu proposals.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-5 py-2.5 text-[13px] font-medium rounded-[var(--radius-sm)] border cursor-pointer"
                  style={{
                    borderColor: "var(--color-border)",
                    color: "var(--color-slate)",
                  }}
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3
                  className="text-[26px] font-normal leading-tight"
                  style={{ color: "var(--color-slate)" }}
                >
                  Request a private proposal
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="lead-name"
                      className="text-[13px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Full name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-ink)",
                      }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="lead-contact"
                      className="text-[13px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      WhatsApp or email
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      required
                      placeholder="+971 50 000 0000"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                      style={{
                        borderColor: "var(--color-border)",
                        color: "var(--color-ink)",
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="lead-venue"
                      className="text-[13px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Preferred venue
                    </label>
                    <select
                      id="lead-venue"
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
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="lead-event"
                      className="text-[13px] font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Occasion &amp; scale
                    </label>
                    <select
                      id="lead-event"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="h-11 px-3.5 text-[14px] rounded-[var(--radius-sm)] border"
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: "var(--color-canvas)",
                        color: "var(--color-ink)",
                      }}
                    >
                      <option value="Private Waterfront Dinner (12–30 Guests)">
                        Private Dinner (12–30 Guests)
                      </option>
                      <option value="Corporate Reception (30–80 Guests)">
                        Corporate Reception (30–80 Guests)
                      </option>
                      <option value="Full Terrace Buyout (80–180 Guests)">
                        Full Terrace Buyout (80–180 Guests)
                      </option>
                      <option value="VIP Chef's Counter">
                        VIP Chef&apos;s Counter
                      </option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="lead-notes"
                    className="text-[13px] font-medium"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Preferred date &amp; notes
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={2}
                    placeholder="Share your target date, cuisine preferences, or special requests..."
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
                    backgroundColor: "var(--color-slate)",
                    color: "var(--color-canvas)",
                  }}
                >
                  Request private dining proposal
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
