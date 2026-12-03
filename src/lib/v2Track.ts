export type V2TrackEvent =
  | "reserve_click"
  | "menu_click"
  | "whatsapp_click"
  | "private_dining_submit"
  | "venue_filter";

export function trackV2Event(
  event: V2TrackEvent,
  detail: Record<string, string | number | undefined> = {}
) {
  if (typeof window === "undefined") return;
  const payload = { event, ...detail, timestamp: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent("marsa:track", { detail: payload }));
  const win = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(payload);
  }
}
