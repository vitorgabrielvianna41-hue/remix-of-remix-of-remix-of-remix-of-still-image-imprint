import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { Brand, Envelope, LoadingScreen } from "@/components/brand";
import { FunnelGuard } from "@/components/funnel-guard";
import { useFunnel } from "@/components/funnel-provider";
import { getGroup } from "@/lib/cartas-catalog";
import { buildPrayerTips, getResultCard } from "@/lib/funnel";
import { getGestureLabel } from "@/lib/questions";
import { trackFunnelEvent } from "@/lib/analytics";

export const Route = createFileRoute("/minha-carta")({
  head: () => ({
    meta: [
      { title: "Minha carta | 49 Cartas de Oração de Nossa Senhora Aparecida" },
      { name: "description", content: "Leia gratuitamente um trecho da carta escolhida pelas suas respostas, antes de assistir à mensagem da Madre Helena." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Aqui está a sua carta" },
      { property: "og:description", content: "Um trecho gratuito entre as 49 Cartas de Oração de Nossa Senhora Aparecida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResultRoute,
});

function ResultRoute() {
  return <FunnelGuard stage="result"><ResultPage /></FunnelGuard>;
}

function ResultPage() {
  const { state } = useFunnel();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    headingRef.current?.focus();
    trackFunnelEvent("preview_view");
  }, []);

  const card = getResultCard(state?.answers ?? {});
  const group = getGroup(state?.answers.q3);
  if (!state || !card || !group) return <LoadingScreen />;
  const name = state.answers.q2;
  const gesture = getGestureLabel(state.answers.q3, state.answers.q8);

  return (
    <main className="result-page">
      <header className="result-header"><Brand linked /></header>
      <div className="result-shell">
        <section className="result-hero" data-result-card>
          <p className="eyebrow">SUA CARTA ENTRE AS 49</p>
          <h1 ref={headingRef} tabIndex={-1}>{name ? `${name}, aqui está a sua carta.` : "Aqui está a sua carta."}</h1>
          <Envelope number={card.id} />
          <div className="card-heading">
            <p className="chosen-intention">Você escolheu <strong>“{state.answers.q4Label ?? card.option}”</strong></p>
            <p className="card-devotion">{group.theme} • Carta {String(card.id).padStart(2, "0")}</p>
            <h2>{card.title}</h2>
          </div>
          <Link className="primary-button message-cta" to="/apresentacao">Assistir à mensagem da Madre Helena</Link>
          <section className="excerpt-section" aria-labelledby="excerpt-title">
            <h2 id="excerpt-title">Um trecho para você</h2>
            <blockquote>“{card.excerpt}”</blockquote>
          </section>
          <section className="gesture-section">
            <h2>Um gesto para hoje</h2>
            <p>{gesture}</p>
            <Link className="primary-button message-cta" to="/apresentacao">Assistir à mensagem da Madre Helena</Link>
          </section>
        </section>

        <details className="prayer-details">
          <summary>Meu jeito de rezar <span aria-hidden="true">+</span></summary>
          <ul>{buildPrayerTips(state.answers).map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </details>

        <section className="message-bridge">
          <p>Há dias em que a gente reza por alguém. Em outros, é a gente que precisa de colo. Conheça as outras cartas e reze um pouco com a Madre Helena.</p>
          <p className="microcopy">A coleção completa é apresentada no final.</p>
        </section>
      </div>
    </main>
  );
}
