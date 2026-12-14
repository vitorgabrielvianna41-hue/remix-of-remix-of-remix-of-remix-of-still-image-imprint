import { CTA_SECONDS_BEFORE_END } from "@/config";

export function hasReachedOfferTime(seconds: number, duration: number) {
  return Number.isFinite(seconds) && Number.isFinite(duration) && duration > 0 &&
    seconds > 0 && seconds >= Math.max(0, duration - CTA_SECONDS_BEFORE_END);
}

export function offerStateAfterProgress(wasShown: boolean, seconds: number, duration: number, ended = false) {
  return wasShown || ended || hasReachedOfferTime(seconds, duration);
}
