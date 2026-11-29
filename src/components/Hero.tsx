import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";
import { buttonClasses } from "@/components/Button";
import { BlueprintMark } from "@/components/hero/BlueprintMark";
import { RevealWord } from "@/components/hero/RevealWord";
import { Link } from "@/i18n/navigation";

const corners = [
  "-left-1.5 -top-1.5 border-l-2 border-t-2",
  "-right-1.5 -top-1.5 border-r-2 border-t-2",
  "-left-1.5 -bottom-1.5 border-l-2 border-b-2",
  "-right-1.5 -bottom-1.5 border-r-2 border-b-2",
];

// Faixa de prova logo abaixo do título: só o que já existe e pode ser
// verificado no próprio site (método, projeto demonstrativo, artigos).
// Nada de números de escala, logos ou depoimentos que ainda não existem.
const proofItems = [
  { key: "method", href: "/#como-trabalhamos" },
  { key: "project", href: "/o-que-fazemos/infraestrutura" },
  { key: "insights", href: "/insights" },
] as const;

export function Hero() {
  const t = useTranslations("Hero");

  return (
    // id="session-1": destino do logo no header. scroll-mt = altura do header
    // sticky + 1px de borda (81px / lg:87px) para a seção não ficar coberta.
    <section
      id="session-1"
      className="relative scroll-mt-[81px] overflow-hidden blueprint-grid py-12 sm:py-16 lg:scroll-mt-[87px] lg:py-20"
    >
      <Container wide>
        <div className="relative overflow-hidden border border-dashed border-divider px-6 py-10 sm:px-10 sm:py-14 lg:px-20 lg:py-16">
          {corners.map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={`absolute h-4 w-4 border-accent-light ${position}`}
            />
          ))}

          <div className="grid items-center gap-12 lg:grid-cols-[58%_42%] lg:gap-16">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-accent-2">
                {t("eyebrow")}
              </p>

              <h1 className="max-w-[46rem] text-4xl font-bold tracking-[-0.02em] sm:text-5xl lg:text-[clamp(3.5rem,4.4vw,4.75rem)] lg:leading-[1.02]">
                {t("titleLead")}{" "}
                <RevealWord className="bg-[linear-gradient(110deg,var(--color-accent-highlight)_0%,var(--color-accent-light)_55%,var(--color-accent-mid)_100%)] bg-clip-text text-transparent">
                  {t("titleHighlight")}
                </RevealWord>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-text/80">{t("lead")}</p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                {/* Âncora nativa: mesma regra do Header para #contato. */}
                <a href="#contato" className={buttonClasses("primary")}>
                  {t("ctaPrimary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/o-que-fazemos" className={buttonClasses("secondary")}>
                  {t("ctaSecondary")}
                </Link>
              </div>
            </div>

            <BlueprintMark />
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-px overflow-hidden border border-divider bg-divider sm:grid-cols-3">
          {proofItems.map((item) => (
            <li key={item.key} className="bg-bg">
              <Link
                href={item.href}
                className="group flex h-full flex-col gap-1.5 px-5 py-5 text-text no-underline transition-colors duration-200 hover:bg-surface sm:px-6"
              >
                <span className="text-xs uppercase tracking-[0.15em] text-accent-2">{t(`proof.${item.key}.label`)}</span>
                <span className="text-base font-medium leading-snug">
                  {t(`proof.${item.key}.text`)}
                  <ArrowRight
                    className="ml-1.5 inline h-3.5 w-3.5 text-accent-2 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
