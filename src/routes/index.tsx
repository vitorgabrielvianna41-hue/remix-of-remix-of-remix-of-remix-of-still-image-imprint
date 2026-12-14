import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Brand, Envelope } from "@/components/brand";
import { useFunnel } from "@/components/funnel-provider";
import { trackFunnelEvent } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "49 Cartas de Oração de Nossa Senhora Aparecida" },
      { name: "description", content: "Descubra qual das 49 cartas fala do seu momento e leia um trecho grátis antes de assistir ao vídeo." },
      { property: "og:title", content: "49 Cartas de Oração de Nossa Senhora Aparecida" },
      { property: "og:description", content: "Responda a 8 perguntas e leia gratuitamente um trecho da carta indicada para o seu momento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: OpeningPage,
});

function OpeningPage() {
  const { startNew } = useFunnel();
  const navigate = useNavigate();
  const begin = () => {
    trackFunnelEvent("quiz_start");
    startNew();
    void navigate({ to: "/quiz" });
  };

  return (
    <main className="opening-page">
      <div className="opening-ornament" aria-hidden="true" />
      <section className="opening-content">
        <Brand />
        <Envelope compact />
        <p className="eyebrow">49 CARTAS DE ORAÇÃO • NOSSA SENHORA APARECIDA</p>
        <h1>Qual das 49 cartas fala do que você está vivendo hoje?</h1>
        <p className="opening-subtitle">Pense em alguém ou em algo que você quer levar à oração. Suas respostas vão ajudar a escolher uma carta para esse momento.</p>
        <button className="primary-button" type="button" onClick={begin}>Descobrir minha carta</button>
        <p className="microcopy">Responda e leia um trecho grátis antes do vídeo. A coleção completa é opcional e paga.</p>
      </section>
    </main>
  );
}
