import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { Brand, LoadingScreen } from "@/components/brand";
import { FunnelGuard } from "@/components/funnel-guard";
import { useFunnel } from "@/components/funnel-provider";
import { OfferBlock } from "@/components/offer";
import { WistiaPlayer } from "@/components/wistia-player";
import { hasSupport, hasVslSource, SUPPORT_EMAIL, VSL_VERSION } from "@/config";
import { offerStateAfterProgress } from "@/lib/playback";
import { trackFunnelEvent } from "@/lib/analytics";

export const Route = createFileRoute("/apresentacao")({
  head: () => ({
    meta: [
      { title: "Mensagem da Madre Helena | 49 Cartas de Oração" },
      { name: "description", content: "Assista à mensagem da Madre Helena e conheça a coleção 49 Cartas de Oração de Nossa Senhora Aparecida." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Essa carta é só o começo" },
      { property: "og:description", content: "Reze com a Madre Helena e conheça as 49 Cartas de Oração de Nossa Senhora Aparecida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PresentationRoute,
});

function PresentationRoute() {
  return <FunnelGuard stage="presentation"><PresentationPage /></FunnelGuard>;
}

function PresentationPage() {
  const { state, unlockOffer, completePresentation, savePlayback } = useFunnel();
  const [attempt, setAttempt] = useState(0);
  const [mediaError, setMediaError] = useState(false);

  useEffect(() => {
    if (state?.presentation.offerShown && state.presentation.vslVersion === VSL_VERSION) trackFunnelEvent("offer_shown");
  }, [state?.presentation.offerShown, state?.presentation.vslVersion]);

  useEffect(() => {
    if (state?.presentation.completed) trackFunnelEvent("vsl_complete");
  }, [state?.presentation.completed]);

  const handleProgress = useCallback((seconds: number, duration: number) => {
    if (!state?.quizCompleted) return;
    const wasShown = state.presentation.offerShown && state.presentation.vslVersion === VSL_VERSION;
    if (offerStateAfterProgress(wasShown, seconds, duration)) unlockOffer();
    savePlayback(seconds);
  }, [savePlayback, state, unlockOffer]);

  const handleEnded = useCallback(() => {
    completePresentation();
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }, [completePresentation]);

  const handlePlay = useCallback(() => trackFunnelEvent("vsl_start"), []);
  const retry = () => {
    setMediaError(false);
    setAttempt((value) => value + 1);
  };

  if (!state) return <LoadingScreen />;
  const name = state.answers.q2;

  return (
    <main className="presentation-page">
      <div className="presentation-shell">
        <div className="presentation-topbar"><Brand /></div>
        <section className="presentation-heading">
          <p className="eyebrow">UMA MENSAGEM DA MADRE HELENA</p>
          <h1>{name ? `${name}, essa carta é só o começo.` : "Essa carta é só o começo."}</h1>
          <p>Reze comigo e descubra como usar as 49 cartas no dia a dia.</p>
        </section>

        {hasVslSource && !mediaError ? (
          <WistiaPlayer key={attempt} initialTime={state.presentation.playbackSeconds} onPlay={handlePlay} onEnded={handleEnded} onTimeUpdate={handleProgress} onError={() => setMediaError(true)} />
        ) : (
          <div className="media-unavailable" role="alert">
            <span className="media-symbol" aria-hidden="true">▶</span>
            <h2>{mediaError ? "Não foi possível carregar a apresentação." : "Apresentação temporariamente indisponível"}</h2>
            <p>{mediaError ? "Tente carregar o vídeo novamente." : "Tente novamente em alguns instantes."}</p>
            {hasVslSource && <button className="secondary-button" type="button" onClick={retry}>Tentar novamente</button>}
            {hasSupport && <a className="support-link" href={`mailto:${SUPPORT_EMAIL}`}>Falar com o suporte</a>}
          </div>
        )}

        {state.presentation.offerShown && state.presentation.vslVersion === VSL_VERSION && <OfferBlock />}
      </div>
    </main>
  );
}
