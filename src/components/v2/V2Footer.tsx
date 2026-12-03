"use client";

import { useEffect, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { V2_VENUES, type V2Venue } from "@/data/v2Venues";

interface V2FooterProps {
  onOpenMenu: (venue: V2Venue) => void;
  onOpenPrivacy: () => void;
  onOpenReserve: () => void;
}

export function V2Footer({
  onOpenMenu,
  onOpenPrivacy,
  onOpenReserve,
}: V2FooterProps) {
  const [showStickyCta, setShowStickyCta] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyCta(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer
        id="footer-contact"
        className="border-t border-[#F5F1E8]/12 bg-[#101820] pt-16 pb-28 text-[#F5F1E8] md:pb-14"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <img
                src="/assets/logos/logo-light.svg"
                alt="Marsa Al Noor — Dubai Marina"
                width={220}
                height={44}
                className="h-11 w-auto"
              />
              <p
                className="mt-4 max-w-sm text-[13.5px] leading-[1.7] text-[#A39B8E]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Eight signature waterfront restaurants, lounges, and beachside
                destinations along Dubai Marina.
              </p>
            </div>

            <div className="lg:col-span-4">
              <p
                className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A572]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Venues
              </p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                {V2_VENUES.map((venue) => (
                  <li key={venue.id}>
                    <button
                      type="button"
                      onClick={() => onOpenMenu(venue)}
                      className="cursor-pointer text-left text-[13.5px] text-[#F5F1E8]/80 transition-colors hover:text-[#C5A572]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      {venue.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p
                className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A572]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Dubai Marina Concierge
              </p>
              <ul
                className="space-y-3 text-[13.5px] text-[#F5F1E8]/80"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                  <span>Waterfront Promenade, Dubai Marina, Dubai, UAE</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                  <span>+971 4 555 0192 (Concept Concierge)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                  <span>concierge@marsaalnoor.example</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col items-start justify-between gap-4 border-t border-[#F5F1E8]/12 pt-8 text-[12px] text-[#A39B8E] sm:flex-row sm:items-center"
            style={{ fontFamily: "var(--v2-font-body)" }}
          >
            <p>© 2026 Marsa Al Noor — Dubai Marina. Conceptual luxury dining showcase.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="cursor-pointer transition-colors hover:text-[#FAF8F4]"
              >
                Privacy Policy
              </button>
              <a
                href="#top"
                className="transition-colors hover:text-[#FAF8F4]"
              >
                Back to Top
              </a>
            </div>
          </div>
        </div>
      </footer>

      {showStickyCta && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F5F1E8]/15 bg-[#101820]/95 px-4 py-3 backdrop-blur-md md:hidden">
          <button
            type="button"
            onClick={onOpenReserve}
            data-track="reserve_click"
            data-track-source="mobile_sticky"
            className="w-full rounded-[2px] bg-[#C5A572] py-3.5 text-center text-[12px] font-medium uppercase tracking-[0.16em] text-[#101820]"
            style={{ fontFamily: "var(--v2-font-body)" }}
          >
            Reserve a Table
          </button>
        </div>
      )}
    </>
  );
}
