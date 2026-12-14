import { createFileRoute, Link } from "@tanstack/react-router";
import { Brand } from "@/components/brand";

export const Route = createFileRoute("/informativo")({
  head: () => ({
    meta: [
      { title: "Sobre o conteúdo | 49 Cartas de Oração de Nossa Senhora Aparecida" },
      { name: "description", content: "Informações sobre o conteúdo devocional e a privacidade do teste 49 Cartas de Oração de Nossa Senhora Aparecida." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Sobre as 49 Cartas de Oração de Nossa Senhora Aparecida" },
      { property: "og:description", content: "Informações sobre o conteúdo e a privacidade do teste." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: InformationPage,
});

function InformationPage() {
  return (
    <main className="information-page">
      <div className="information-shell">
        <Brand />
        <h1>Sobre o conteúdo</h1>
        <p>49 Cartas de Oração de Nossa Senhora Aparecida reúne reflexões autorais inspiradas em sete devoções marianas. Cada título de Nossa Senhora representa uma devoção à mesma Maria.</p>
        <p>O teste não faz diagnóstico espiritual e não apresenta as cartas como revelações. Sua indicação deriva apenas das escolhas feitas nas perguntas.</p>
        <h2>Privacidade do teste</h2>
        <p>Nome e respostas ficam somente na sessão desta aba. Eles não são incluídos em links nem enviados a serviços de publicidade. Ao recomeçar o teste, os dados da execução anterior são apagados.</p>
        <Link className="secondary-button" to="/">Voltar ao início</Link>
      </div>
    </main>
  );
}
