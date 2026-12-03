"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Mail, Users, Utensils } from "lucide-react";
import { V2_VENUES } from "@/data/v2Venues";
import { trackV2Event } from "@/lib/v2Track";

const OCCASIONS = [
  "Private Celebration",
  "Corporate Event",
  "Romantic Occasion",
  "Group Dining",
  "Exclusive Venue Hire",
];

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  preferredVenue: string;
  occasion: string;
  guestCount: string;
  preferredDate: string;
  requirements: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  preferredVenue: "",
  occasion: "Private Celebration",
  guestCount: "",
  preferredDate: "",
  requirements: "",
};

export function V2PrivateDining() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "preview-ready">("idle");

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim()) next.phone = "Please enter a contact phone number.";
    if (!values.preferredVenue) next.preferredVenue = "Please select a preferred venue.";
    if (!values.guestCount.trim() || Number(values.guestCount) < 2) {
      next.guestCount = "Please enter a guest count (minimum 2).";
    }
    if (!values.preferredDate) next.preferredDate = "Please choose a preferred date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    trackV2Event("private_dining_submit", {
      venue: values.preferredVenue,
      occasion: values.occasion,
    });
    window.setTimeout(() => {
      setStatus("preview-ready");
    }, 350);
  };

  const mailtoBody = encodeURIComponent(
    `Private Dining Proposal Request\n\n` +
      `Name: ${values.fullName}\n` +
      `Email: ${values.email}\n` +
      `Phone: ${values.phone}\n` +
      `Preferred Venue: ${values.preferredVenue}\n` +
      `Occasion: ${values.occasion}\n` +
      `Guest Count: ${values.guestCount}\n` +
      `Preferred Date: ${values.preferredDate}\n` +
      `Additional Requirements: ${values.requirements || "None"}`
  );

  return (
    <section
      id="private-dining"
      aria-labelledby="private-dining-heading"
      className="bg-[#F5F1E8] py-20 text-[#191919] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="v2-reveal lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" aria-hidden="true" />
              <span
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#686157]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Private Dining &amp; Events
              </span>
            </div>

            <h2
              id="private-dining-heading"
              className="text-[clamp(2.25rem,3.8vw,3.3rem)] font-normal leading-[1.08] text-[#101820]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Host an Exceptional Occasion
            </h2>

            <p
              className="mt-5 text-[15px] leading-[1.75] text-[#191919]/80"
              style={{ fontFamily: "var(--v2-font-body)" }}
            >
              From intimate celebrations and romantic occasions to corporate
              dinners, group dining, and exclusive venue hire, our events team
              tailors every evening along the Dubai Marina waterfront.
            </p>

            <div className="mt-8 overflow-hidden rounded-[2px]">
              <img
                src="/assets/images/private-dining/private-dining.webp"
                alt="Candlelit private dining table setting prepared for an evening celebration"
                width={1200}
                height={750}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#101820]/14 pt-6 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                <span className="text-[12.5px] leading-snug text-[#191919]/85" style={{ fontFamily: "var(--v2-font-body)" }}>
                  Private &amp; Semi-Private Spaces
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Utensils className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                <span className="text-[12.5px] leading-snug text-[#191919]/85" style={{ fontFamily: "var(--v2-font-body)" }}>
                  Tailored Menus by Our Chefs
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A572]" strokeWidth={1.35} aria-hidden="true" />
                <span className="text-[12.5px] leading-snug text-[#191919]/85" style={{ fontFamily: "var(--v2-font-body)" }}>
                  Dedicated Event Coordination
                </span>
              </div>
            </div>
          </div>

          <div className="v2-reveal lg:col-span-7">
            <div className="rounded-[2px] border border-[#101820]/12 bg-[#FAF8F4] p-7 sm:p-10">
              <h3
                className="text-[28px] font-normal text-[#101820]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Request a Private Dining Proposal
              </h3>
              <p
                className="mt-1.5 text-[13px] text-[#686157]"
                style={{ fontFamily: "var(--v2-font-body)" }}
              >
                Share your occasion details and preferred venue below.
              </p>

              {status === "preview-ready" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-[2px] border border-[#C5A572]/50 bg-[#F5F1E8] p-6"
                >
                  <p
                    className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#686157]"
                    style={{ fontFamily: "var(--v2-font-body)" }}
                  >
                    Preview Mode — No Backend Connected
                  </p>
                  <h4
                    className="mt-2 text-[22px] font-normal text-[#101820]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Proposal Summary Prepared
                  </h4>
                  <p
                    className="mt-2 text-[14px] leading-relaxed text-[#191919]/80"
                    style={{ fontFamily: "var(--v2-font-body)" }}
                  >
                    This static preview validates your enquiry without sending an
                    automated email. Once connected to the client&apos;s mail or
                    CRM endpoint, this form submits directly. You can open your
                    email client with this summary now:
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={`mailto:concierge@marsaalnoor.example?subject=${encodeURIComponent(
                        `Private Dining Proposal — ${values.preferredVenue}`
                      )}&body=${mailtoBody}`}
                      className="inline-flex items-center gap-2 rounded-[2px] bg-[#101820] px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#191919]"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
                      Open Email Draft
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setValues(INITIAL_VALUES);
                      }}
                      className="cursor-pointer rounded-[2px] border border-[#101820]/25 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-[#101820]"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pd-fullName"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="pd-fullName"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Your full name"
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820] placeholder:text-[#686157]/70"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pd-email"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Email *
                    </label>
                    <input
                      id="pd-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820] placeholder:text-[#686157]/70"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pd-phone"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Phone *
                    </label>
                    <input
                      id="pd-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+971 50 000 0000"
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820] placeholder:text-[#686157]/70"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pd-venue"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Preferred Venue *
                    </label>
                    <select
                      id="pd-venue"
                      required
                      value={values.preferredVenue}
                      onChange={(e) =>
                        setValues({ ...values, preferredVenue: e.target.value })
                      }
                      aria-invalid={Boolean(errors.preferredVenue)}
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820]"
                    >
                      <option value="">Select a venue</option>
                      {V2_VENUES.map((v) => (
                        <option key={v.id} value={v.name}>
                          {v.name} — {v.cuisine}
                        </option>
                      ))}
                      <option value="Exclusive Multi-Venue Hire">
                        Exclusive Multi-Venue Hire
                      </option>
                    </select>
                    {errors.preferredVenue && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">
                        {errors.preferredVenue}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pd-occasion"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Occasion
                    </label>
                    <select
                      id="pd-occasion"
                      value={values.occasion}
                      onChange={(e) => setValues({ ...values, occasion: e.target.value })}
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820]"
                    >
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pd-guests"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Guest Count *
                    </label>
                    <input
                      id="pd-guests"
                      type="number"
                      min={2}
                      max={500}
                      required
                      value={values.guestCount}
                      onChange={(e) => setValues({ ...values, guestCount: e.target.value })}
                      aria-invalid={Boolean(errors.guestCount)}
                      placeholder="e.g. 24"
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820] placeholder:text-[#686157]/70"
                    />
                    {errors.guestCount && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">{errors.guestCount}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pd-date"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="pd-date"
                      type="date"
                      required
                      value={values.preferredDate}
                      onChange={(e) =>
                        setValues({ ...values, preferredDate: e.target.value })
                      }
                      aria-invalid={Boolean(errors.preferredDate)}
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820]"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-[12px] text-[#8B2626]">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="pd-requirements"
                      className="mb-1.5 block text-[12px] font-medium text-[#101820]"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      Additional Requirements
                    </label>
                    <textarea
                      id="pd-requirements"
                      rows={3}
                      value={values.requirements}
                      onChange={(e) =>
                        setValues({ ...values, requirements: e.target.value })
                      }
                      placeholder="Dietary preferences, seating style, audiovisual or floral notes..."
                      className="w-full rounded-[2px] border border-[#101820]/20 bg-white px-3.5 py-2.5 text-[14px] text-[#101820] placeholder:text-[#686157]/70"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-[2px] bg-[#101820] px-6 py-4 text-[12px] font-medium uppercase tracking-[0.16em] text-[#FAF8F4] transition-colors hover:bg-[#191919] disabled:opacity-60"
                      style={{ fontFamily: "var(--v2-font-body)" }}
                    >
                      {status === "submitting"
                        ? "Validating Enquiry..."
                        : "Request a Private Dining Proposal"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
