"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";

interface NavbarProps {
  onOpenReserve: () => void;
}

export function Navbar({ onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "The Collection", href: "#venues" },
    { label: "Winter Season", href: "#seasonal" },
    { label: "Private Dining", href: "#private-dining" },
    { label: "Location", href: "#footer" },
  ];

  return (
    <header
      className="sticky top-0 z-40 transition-surface border-b"
      style={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.96)" : "var(--color-canvas)",
        borderColor: "var(--color-border)",
        backdropFilter: scrolled ? "blur(10px)" : undefined,
      }}
    >
      <div className="site-container flex items-center justify-between h-[72px]">
        <a
          href="#"
          className="flex items-center gap-3 no-underline"
          style={{ color: "var(--color-slate)" }}
          aria-label="Marsa Al Noor Waterfront Dining Home"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 4C11 9.5 7.5 14.5 7.5 19.5C7.5 24.1944 11.3056 28 16 28C20.6944 28 24.5 24.1944 24.5 19.5C24.5 14.5 21 9.5 16 4Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M9.5 20.5C12.5 18.5 19.5 18.5 22.5 20.5"
              stroke="var(--color-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16 11V24"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <span className="flex flex-col leading-none">
            <span
              className="text-[21px] font-medium tracking-[-0.01em]"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-slate)" }}
            >
              Marsa Al Noor
            </span>
            <span
              className="text-[11px] font-normal mt-0.5"
              style={{ color: "var(--color-ink-muted)" }}
            >
              Waterfront Dining Collection
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium whitespace-nowrap transition-surface hover:opacity-75"
              style={{ color: "var(--color-ink)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/v2"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium whitespace-nowrap rounded-[var(--radius-pill)] border transition-surface hover:opacity-85"
            style={{
              borderColor: "var(--color-gold)",
              color: "var(--color-slate)",
              backgroundColor: "var(--color-sand)",
            }}
          >
            <Sparkles size={13} aria-hidden="true" />
            Concept II
          </Link>
          <button
            type="button"
            onClick={onOpenReserve}
            className="px-5 py-2.5 text-[14px] font-medium whitespace-nowrap rounded-[var(--radius-sm)] transition-surface cursor-pointer"
            style={{
              backgroundColor: "var(--color-teal)",
              color: "var(--color-teal-ink)",
            }}
          >
            Reserve a table
          </button>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-[var(--radius-sm)] cursor-pointer"
          style={{ color: "var(--color-slate)" }}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className="lg:hidden border-t px-6 py-5 flex flex-col gap-4"
          style={{
            backgroundColor: "var(--color-canvas)",
            borderColor: "var(--color-border)",
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-[15px] font-medium py-1"
              style={{ color: "var(--color-ink)" }}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/v2"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 text-[14px] font-medium rounded-[var(--radius-sm)] border"
            style={{
              borderColor: "var(--color-gold)",
              color: "var(--color-slate)",
              backgroundColor: "var(--color-sand)",
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            View Concept II (Kinetic Luxury)
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenReserve();
            }}
            className="w-full py-3 text-[14px] font-medium rounded-[var(--radius-sm)] cursor-pointer"
            style={{
              backgroundColor: "var(--color-teal)",
              color: "var(--color-teal-ink)",
            }}
          >
            Reserve a table
          </button>
        </div>
      )}
    </header>
  );
}
