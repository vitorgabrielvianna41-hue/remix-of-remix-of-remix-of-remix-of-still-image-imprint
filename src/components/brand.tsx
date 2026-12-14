import { Link } from "@tanstack/react-router";

const PUBLIC_NAME = "49 Cartas de Oração de Nossa Senhora Aparecida";

export function Brand({ linked = false }: { linked?: boolean }) {
  const content = <><span className="brand-mark" aria-hidden="true">M</span><span>49 CARTAS <i>•</i> NOSSA SENHORA APARECIDA</span></>;
  return linked ? <Link className="brand" to="/" aria-label={`${PUBLIC_NAME} — início`}>{content}</Link> : <div className="brand">{content}</div>;
}

export function GoldRule() {
  return <div className="gold-rule" aria-hidden="true"><span /><i>✦</i><span /></div>;
}

export function Envelope({ number, compact = false }: { number?: number; compact?: boolean }) {
  return (
    <div className={compact ? "envelope-illustration compact" : "envelope-illustration"} aria-label="Ilustração de um envelope marfim com selo dourado e monograma M">
      <div className="envelope-stack" aria-hidden="true">{Array.from({ length: 7 }, (_, index) => <i key={index} />)}</div>
      <div className="envelope-paper">
        <span className="envelope-flap" aria-hidden="true" />
        <span className="envelope-seal" aria-hidden="true">M</span>
        {number !== undefined && <strong>Carta nº {String(number).padStart(2, "0")} de 49</strong>}
      </div>
    </div>
  );
}

export function LoadingScreen() {
  return <main className="page-center"><Brand /><p className="loading-copy" role="status">Preparando sua jornada…</p></main>;
}
