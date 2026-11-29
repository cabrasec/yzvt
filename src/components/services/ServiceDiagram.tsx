import type { ServiceKey } from "@/lib/services";

// Mini-diagramas de cada serviço, na mesma gramática de linhas finas e nós
// dos artigos (FlowChain, AutomationFlowArt). Seguem a superfície atual via
// tokens (stroke-divider, fill-accent-2), então funcionam no claro e no escuro.
export function ServiceDiagram({ service, className = "" }: { service: ServiceKey; className?: string }) {
  return (
    <svg viewBox="0 0 160 88" className={`h-[88px] w-[160px] ${className}`} aria-hidden="true" fill="none">
      {service === "infraestrutura" && (
        <>
          <rect x="20.5" y="10.5" width="96" height="16" className="stroke-text/30" strokeWidth="1" />
          <rect x="20.5" y="36.5" width="96" height="16" className="stroke-text/30" strokeWidth="1" />
          <rect x="20.5" y="62.5" width="96" height="16" className="stroke-accent-2" strokeWidth="1" />
          <circle cx="30" cy="18.5" r="2.5" className="fill-text/35" />
          <circle cx="30" cy="44.5" r="2.5" className="fill-text/35" />
          <circle cx="30" cy="70.5" r="2.5" className="fill-accent-2" />
          <path d="M116.5 18.5 H 136.5 V 70.5 H 116.5 M136.5 44.5 H 116.5" className="stroke-accent-2/60" strokeWidth="1" />
          <circle cx="136.5" cy="44.5" r="4" className="fill-accent-2" />
        </>
      )}

      {service === "automacoes" && (
        <>
          <path d="M14 44 H 146" className="stroke-text/30" strokeWidth="1" />
          <path d="M60 44 V 18 H 100 V 44" className="stroke-accent-2/60" strokeWidth="1" />
          <circle cx="14" cy="44" r="4.5" className="fill-bg stroke-text/40" strokeWidth="1" />
          <circle cx="60" cy="44" r="4.5" className="fill-accent-2" />
          <circle cx="80" cy="18" r="4.5" className="fill-accent-2" />
          <circle cx="100" cy="44" r="4.5" className="fill-accent-2" />
          <circle cx="146" cy="44" r="5.5" className="fill-bg stroke-accent-2" strokeWidth="1" />
          <path d="M14 70 H 146" className="stroke-text/15" strokeWidth="1" strokeDasharray="2 4" />
        </>
      )}

      {service === "desenvolvimentoWeb" && (
        <>
          <rect x="12.5" y="8.5" width="120" height="72" className="stroke-text/30" strokeWidth="1" />
          <path d="M12 20.5 H 133" className="stroke-text/30" strokeWidth="1" />
          <circle cx="20" cy="14.5" r="1.8" className="fill-text/30" />
          <circle cx="27" cy="14.5" r="1.8" className="fill-text/30" />
          <rect x="22" y="31" width="66" height="6" className="fill-text/60" />
          <rect x="22" y="42" width="44" height="6" className="fill-text/25" />
          <rect x="22.5" y="56.5" width="34" height="12" className="stroke-accent-2" strokeWidth="1" />
          <path d="M56.5 62.5 H 150" className="stroke-accent-2/60" strokeWidth="1" />
          <circle cx="150" cy="62.5" r="4" className="fill-accent-2" />
        </>
      )}

      {service === "saasMicrosaas" && (
        <>
          <rect x="16.5" y="32.5" width="40" height="24" className="stroke-accent-2" strokeWidth="1" />
          <circle cx="36.5" cy="44.5" r="3.5" className="fill-accent-2" />
          <path d="M56.5 44.5 H 86.5 M86.5 16.5 V 72.5 M86.5 16.5 H 116.5 M86.5 44.5 H 116.5 M86.5 72.5 H 116.5" className="stroke-text/30" strokeWidth="1" />
          <rect x="116.5" y="9.5" width="28" height="14" className="stroke-text/35" strokeWidth="1" />
          <rect x="116.5" y="37.5" width="28" height="14" className="stroke-text/35" strokeWidth="1" />
          <rect x="116.5" y="65.5" width="28" height="14" className="stroke-text/35" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}
