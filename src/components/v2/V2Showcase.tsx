"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { V2Venue } from "@/data/v2Venues";
import { trackV2Event } from "@/lib/v2Track";
import { V2ClosingCta } from "./V2ClosingCta";
import { V2EditorialSection } from "./V2EditorialSection";
import { V2Footer } from "./V2Footer";
import { V2Hero } from "./V2Hero";
import { V2MenuDrawer, V2PrivacyModal, V2ReserveModal } from "./V2Modals";
import { V2Navbar } from "./V2Navbar";
import { V2PrivateDining } from "./V2PrivateDining";
import { V2VenueDirectory } from "./V2VenueDirectory";
import { V2VenuesCarousel } from "./V2VenuesCarousel";

gsap.registerPlugin(ScrollTrigger);

export function V2Showcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveVenueId, setReserveVenueId] = useState<string | undefined>(
    undefined
  );
  const [menuVenue, setMenuVenue] = useState<V2Venue | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const openReserve = (venueId?: string) => {
    setReserveVenueId(venueId);
    setReserveOpen(true);
    trackV2Event("reserve_click", { venue: venueId ?? "any" });
  };

  const openMenu = (venue: V2Venue) => {
    setMenuVenue(venue);
    trackV2Event("menu_click", { venue: venue.id });
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".v2-hero-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".v2-reveal").forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".v2-image-clip").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(6% 0% 6% 0%)",
          duration: 0.9,
          ease: "power2.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[#101820] text-[#FAF8F4] selection:bg-[#C5A572] selection:text-[#101820]"
    >
      <V2Navbar onOpenReserve={openReserve} />

      <main>
        <V2Hero onOpenReserve={openReserve} />
        <V2VenuesCarousel onOpenMenu={openMenu} onOpenReserve={openReserve} />
        <V2EditorialSection onOpenMenu={openMenu} onOpenReserve={openReserve} />
        <V2VenueDirectory onOpenMenu={openMenu} onOpenReserve={openReserve} />
        <V2PrivateDining />
        <V2ClosingCta onOpenReserve={() => openReserve()} />
      </main>

      <V2Footer
        onOpenMenu={openMenu}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenReserve={() => openReserve()}
      />

      <V2ReserveModal
        open={reserveOpen}
        initialVenueId={reserveVenueId}
        onClose={() => setReserveOpen(false)}
      />
      <V2MenuDrawer
        venue={menuVenue}
        onClose={() => setMenuVenue(null)}
        onReserve={(id) => openReserve(id)}
      />
      <V2PrivacyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
