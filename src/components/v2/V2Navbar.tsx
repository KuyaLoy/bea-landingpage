"use client";

import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";

interface V2NavbarProps {
  onOpenReserve: (venueId?: string) => void;
}

const NAV_LINKS = [
  { label: "Explore Venues", href: "#venues-directory" },
  { label: "Dining Experiences", href: "#editorial-experience" },
  { label: "Private Dining", href: "#private-dining" },
  { label: "Contact", href: "#footer-contact" },
];

export function V2Navbar({ onOpenReserve }: V2NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#101820]/96 backdrop-blur-md border-b border-[#F5F1E8]/12 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
          : "bg-gradient-to-b from-[#101820]/85 via-[#101820]/40 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-12">
        <a
          href="#top"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-[#C5A572]"
          aria-label="Marsa Al Noor — Dubai Marina Home"
        >
          <img
            src="/assets/logos/logo-light.svg"
            alt="Marsa Al Noor — Dubai Marina"
            width={220}
            height={44}
            className="h-10 w-auto lg:h-11"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-normal tracking-[0.06em] text-[#F5F1E8]/85 transition-colors duration-200 hover:text-[#C5A572]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#venues-directory"
            aria-label="Jump to venue directory"
            className="flex h-10 w-10 items-center justify-center rounded-[2px] text-[#F5F1E8]/80 transition-colors hover:text-[#C5A572]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.35} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onOpenReserve()}
            data-track="reserve_click"
            data-track-source="navbar"
            className="cursor-pointer rounded-[2px] bg-[#C5A572] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#101820] transition-colors duration-200 hover:bg-[#D4B888]"
            style={{ fontFamily: "var(--v2-font-body)" }}
          >
            Reserve a Table
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="v2-mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#F5F1E8]/20 text-[#FAF8F4] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.35} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.35} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="v2-mobile-menu"
          className="border-t border-[#F5F1E8]/12 bg-[#101820] px-6 pb-8 pt-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#F5F1E8]/10 pb-3 text-[15px] tracking-[0.05em] text-[#F5F1E8]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReserve();
              }}
              data-track="reserve_click"
              data-track-source="mobile_menu"
              className="mt-2 w-full rounded-[2px] bg-[#C5A572] px-5 py-3.5 text-center text-[12px] font-medium uppercase tracking-[0.15em] text-[#101820]"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              Reserve a Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
