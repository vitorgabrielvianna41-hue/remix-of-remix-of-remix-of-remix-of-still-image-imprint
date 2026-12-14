export type FunnelEventName = "quiz_start" | "quiz_step" | "quiz_complete" | "preview_view" | "vsl_start" | "offer_shown" | "checkout_click" | "vsl_complete";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, string | number>>;
  }
}

const emitted = new Set<string>();

export function trackFunnelEvent(name: FunnelEventName, options: { step?: number; repeat?: boolean } = {}) {
  if (typeof window === "undefined") return;
  const key = `${name}:${options.step ?? ""}`;
  if (!options.repeat && emitted.has(key)) return;
  if (!options.repeat) emitted.add(key);
  const detail: Record<string, string | number> = { event: name };
  if (options.step !== undefined) detail["step"] = options.step;
  window.dataLayer?.push(detail);
  window.dispatchEvent(new CustomEvent("cartas49:analytics", { detail }));
}
