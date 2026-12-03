"use client";

import { ArrowRight, ConciergeBell, MessageCircle } from "lucide-react";
import { trackV2Event } from "@/lib/v2Track";

interface V2ClosingCtaProps {
  onOpenReserve: () => void;
}

export function V2ClosingCta({ onOpenReserve }: V2ClosingCtaProps) {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden bg-[#101820] py-24 lg:py-32"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/assets/images/private-dining/closing-cta.webp"
          alt="Warm candlelight across a waterfront dining table at Marsa Al Noor"
          width={1920}
          height={1080}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,24,32,0.94) 0%, rgba(16,24,32,0.78) 55%, rgba(16,24,32,0.88) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="v2-reveal flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" aria-hidden="true" />
              <span
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5A572]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Concierge &amp; Reservations
              </span>
            </div>

            <h2
              id="closing-cta-heading"
              className="text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.08] text-[#FAF8F4]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Your Next Exceptional Dining Experience Awaits.
            </h2>

            <p
              className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[#F5F1E8]/80"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Reserve your table directly across any of our eight waterfront
              venues, or speak with our Dubai Marina dining concierge for
              bespoke arrangements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenReserve}
              data-track="reserve_click"
              data-track-source="closing_cta"
              className="group inline-flex cursor-pointer items-center gap-3 rounded-[2px] bg-[#C5A572] px-7 py-4 text-[12px] font-medium uppercase tracking-[0.15em] text-[#101820] transition-colors hover:bg-[#D4B888]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Reserve a Table
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </button>

            <a
              href="#private-dining"
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#F5F1E8]/30 px-6 py-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:border-[#C5A572] hover:text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              <ConciergeBell className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
              Contact Concierge
            </a>

            <a
              href="https://wa.me/97145550192"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackV2Event("whatsapp_click", { source: "closing_cta" })}
              className="inline-flex items-center gap-2 rounded-[2px] border border-[#F5F1E8]/20 px-5 py-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[#F5F1E8]/85 transition-colors hover:border-[#C5A572] hover:text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
