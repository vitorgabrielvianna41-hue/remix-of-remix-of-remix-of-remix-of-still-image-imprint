import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { FunnelProvider } from "@/components/funnel-provider";

function NotFoundComponent() {
  return (
    <main className="page-center">
      <p className="eyebrow">PÁGINA NÃO ENCONTRADA</p>
      <h1>Esta página não existe.</h1>
      <p>Volte ao início para encontrar sua carta.</p>
      <Link className="primary-button" to="/">Voltar ao início</Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <main className="page-center">
      <h1>Não foi possível abrir esta página.</h1>
      <p>Tente novamente ou volte ao início.</p>
      <button className="primary-button" type="button" onClick={() => { router.invalidate(); reset(); }}>Tentar novamente</button>
      <a className="text-button" href="/">Voltar ao início</a>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "As 49 Cartas de Nossa Senhora" },
      { name: "description", content: "Uma jornada de oração e reflexão com 49 cartas inspiradas em sete devoções marianas." },
      { property: "og:title", content: "As 49 Cartas de Nossa Senhora" },
      { property: "og:description", content: "Uma jornada de oração e reflexão com 49 cartas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "theme-color", content: "#f7f1e5" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Nunito+Sans:wght@400;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><FunnelProvider><Outlet /></FunnelProvider></QueryClientProvider>;
}
