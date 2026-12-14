export const VSL_SOURCE = {
  type: "wistia",
  mediaId: "9fgkn78054",
  orientation: "vertical",
} as const;

export const VSL_VERSION = "apresentacao-49-cartas-v3";
export const CTA_SECONDS_BEFORE_END = 50;
export const CHECKOUT_URL = "https://pay.wiapy.com/MwmrcWtfjms";
export const SUPPORT_EMAIL = "";
export const TERMS_URL = "";
export const PRIVACY_URL = "";
export const PRICE_BRL_CENTS = 3790;

export const hasVslSource = Boolean(VSL_SOURCE.mediaId);
export const hasCheckout = CHECKOUT_URL.startsWith("https://");
export const hasSupport = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SUPPORT_EMAIL);
export const hasTerms = TERMS_URL.startsWith("https://");
export const hasPrivacy = PRIVACY_URL.startsWith("https://");
export function isLocalDevelopment() {
  return import.meta.env.DEV && typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
}
