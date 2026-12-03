import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="footer"
      style={{
        backgroundColor: "var(--color-slate-deep)",
        color: "var(--color-canvas)",
      }}
      className="w-full"
    >
      <div className="site-container py-12">
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b"
          style={{ borderColor: "var(--color-border-dark)" }}
        >
          <div>
            <p
              className="text-[26px] font-normal"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Marsa Al Noor
            </p>
            <p
              className="mt-2 text-[14px] flex flex-wrap items-center gap-x-5 gap-y-2"
              style={{ color: "rgba(255, 255, 255, 0.78)" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                Dubai Marina Waterfront Promenade, Dubai, UAE
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={14} aria-hidden="true" />
                +971 4 555 0192
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={14} aria-hidden="true" />
                concierge@marsaalnoor.ae
              </span>
            </p>
          </div>

          <div className="text-[13px]" style={{ color: "rgba(255, 255, 255, 0.78)" }}>
            Valet parking available at Marina Pier & Grand Lobby
          </div>
        </div>

        <div
          className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b text-[13px]"
          style={{
            borderColor: "var(--color-border-dark)",
            color: "rgba(255, 255, 255, 0.78)",
          }}
        >
          <div className="flex flex-wrap items-center gap-5">
            <span>Alba Mare</span>
            <span>Soraia</span>
            <span>Kurohana</span>
            <span>Soleil Beach Club</span>
            <span>The Brassery 1928</span>
            <span>Zafraan</span>
            <span>Solstice Rooftop</span>
            <span>Verbena</span>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px]"
          style={{ color: "rgba(255, 255, 255, 0.65)" }}
        >
          <p>© 2026 Marsa Al Noor Waterfront Dining Collection. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#venues" className="hover:underline">
              Dining Directory
            </a>
            <a href="#seasonal" className="hover:underline">
              Winter Season
            </a>
            <a href="#private-dining" className="hover:underline">
              Private Events
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
