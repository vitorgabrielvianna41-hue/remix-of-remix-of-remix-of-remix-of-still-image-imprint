import { CHECKOUT_URL, hasCheckout } from "@/config";
import { trackFunnelEvent } from "@/lib/analytics";

const ctaLabel = "Quero acessar as 49 cartas";

export function OfferBlock() {
  return (
    <section className="offer-block" data-offer>
      {hasCheckout ? (
        <a className="primary-button checkout-button" href={CHECKOUT_URL} onClick={() => trackFunnelEvent("checkout_click", { repeat: true })}>{ctaLabel}</a>
      ) : (
        <button className="primary-button checkout-button" type="button" disabled>{ctaLabel}</button>
      )}
    </section>
  );
}
