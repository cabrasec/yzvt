import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";

// Apresentação da empresa. A foto de banco (corredor em P&B) deu lugar a um
// diagrama próprio de "antes e depois", na mesma linguagem dos artigos, e o
// propósito abstrato ganhou três frases de método.
const principles = ["understand", "design", "document"] as const;

function BeforeAfter() {
  const t = useTranslations("Purpose");
  const before = t.raw("diagram.beforeItems") as string[];
  const after = t.raw("diagram.afterItems") as string[];

  return (
    <figure className="border border-divider bg-surface p-6 sm:p-8">
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-text/60">{t("diagram.beforeLabel")}</p>
          <svg viewBox="0 0 200 120" className="mt-4 h-auto w-full" aria-hidden="true" fill="none">
            <path d="M30 30 L 150 90 M30 90 L 150 30 M30 30 L 100 60 M150 90 L 100 20 M30 90 L 170 60" className="stroke-text/25" strokeWidth="1" />
            <circle cx="30" cy="30" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="150" cy="90" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="30" cy="90" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="150" cy="30" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="100" cy="60" r="5" className="fill-bg stroke-text/45" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="100" cy="20" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="170" cy="60" r="5" className="fill-bg stroke-text/45" strokeWidth="1" strokeDasharray="2 2" />
          </svg>
          <ul className="mt-4 space-y-1.5">
            {before.map((item) => (
              <li key={item} className="text-sm text-text/70">{item}</li>
            ))}
          </ul>
        </div>

        <div className="sm:border-l sm:border-divider sm:pl-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-2">{t("diagram.afterLabel")}</p>
          <svg viewBox="0 0 200 120" className="mt-4 h-auto w-full" aria-hidden="true" fill="none">
            <path d="M20 60 H 180" className="stroke-text/30" strokeWidth="1" />
            <path d="M70 60 V 25 H 130 V 60" className="stroke-accent-2/60" strokeWidth="1" />
            <circle cx="20" cy="60" r="5" className="fill-bg stroke-text/45" strokeWidth="1" />
            <circle cx="70" cy="60" r="5" className="fill-accent-2" />
            <circle cx="100" cy="25" r="5" className="fill-accent-2" />
            <circle cx="130" cy="60" r="5" className="fill-accent-2" />
            <circle cx="180" cy="60" r="6" className="fill-accent-2" />
            <path d="M20 95 H 180" className="stroke-text/15" strokeWidth="1" strokeDasharray="2 4" />
          </svg>
          <ul className="mt-4 space-y-1.5">
            {after.map((item) => (
              <li key={item} className="text-sm text-text/80">{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-6 border-t border-divider pt-4 text-sm text-text/60">{t("diagram.caption")}</figcaption>
    </figure>
  );
}

export function Purpose() {
  const t = useTranslations("Purpose");

  return (
    <section className="theme-light bg-bg py-20 text-text sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-2">{t("eyebrow")}</p>

            <h2 className="mt-6 text-4xl font-bold leading-[1.04] tracking-[-0.02em] sm:text-5xl lg:text-[4rem]">
              {t("titleLead")}
              <br />
              <span className="text-accent-2">{t("titleHighlight")}</span>
            </h2>

            <div className="mt-8 max-w-lg space-y-5 text-lg text-text/75">
              <p>{t("paragraph1")}</p>
              <p>{t("paragraph2")}</p>
            </div>

            <ul className="mt-10 max-w-lg divide-y divide-divider border-y border-divider">
              {principles.map((key, index) => (
                <li key={key} className="flex gap-4 py-4">
                  <span className="font-mono text-sm text-accent-2">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-base font-semibold text-text">{t(`principles.${key}.title`)}</span>
                    <span className="mt-1 block text-base text-text/70">{t(`principles.${key}.body`)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:sticky lg:top-28">
            <BeforeAfter />
          </div>
        </div>
      </Container>
    </section>
  );
}
