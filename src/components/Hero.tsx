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

const proofItems = [
  { key: "method", href: "/#como-trabalhamos" as const },
  { key: "security", href: "/o-que-fazemos/infraestrutura" as const },
  { key: "insights", href: "/insights" as const },
] as const;

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="session-1"
      className="relative overflow-hidden blueprint-grid py-12 sm:py-16 lg:flex lg:min-h-[min(calc(100svh-5.375rem),54rem)] lg:flex-col lg:justify-center lg:py-0"
    >
      <Container wide className="lg:pt-14 lg:pb-10">
        <div
          aria-hidden="true"
          className="mb-2 hidden justify-end text-right text-[10px] uppercase tracking-[0.15em] text-text/40 sm:flex"
        >
          <span>{t("visual.topline")}</span>
        </div>

        <div className="relative overflow-hidden border border-dashed border-divider px-6 py-10 sm:px-10 sm:py-14 lg:px-20 lg:py-14">
          {corners.map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={"absolute h-4 w-4 border-accent-light " + position}
            />
          ))}

          <div className="grid items-start gap-12 lg:grid-cols-[58%_42%] lg:gap-16">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-accent-2">
                {t("eyebrow")}
              </p>

              <h1 className="text-4xl font-bold tracking-[-0.02em] sm:text-5xl lg:w-[700px] lg:text-[clamp(4rem,5vw,5.5rem)] lg:leading-[0.98]">
                {t("titleLead")}{" "}
                <RevealWord className="bg-[linear-gradient(110deg,var(--color-accent-highlight)_0%,var(--color-accent-light)_55%,var(--color-accent-mid)_100%)] bg-clip-text text-transparent">
                  {t("titleHighlight")}
                </RevealWord>
              </h1>

              <p className="mt-5 max-w-lg text-lg text-text/80">
                {t("lead")}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a href="#contato" className={buttonClasses("primary")}>
                  {t("ctaPrimary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/o-que-fazemos" className={buttonClasses("secondary")}>
                  {t("ctaSecondary")}
                </Link>
              </div>

              <p className="mt-10 max-w-sm border-t border-divider pt-4 text-sm italic text-text-muted">
                {t("visual.quote")}
              </p>
            </div>

            <BlueprintMark />
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-1 border-y border-divider sm:grid-cols-3">
          {proofItems.map((item) => (
            <li
              key={item.key}
              className="border-b border-divider py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
            >
              <Link
                href={item.href}
                className="group block text-text no-underline"
              >
                <span className="block text-[10px] uppercase tracking-[0.15em] text-accent-2">
                  {t("proof." + item.key + ".label")}
                </span>
                <span className="mt-1 block text-sm font-medium leading-snug transition-colors group-hover:text-accent-2">
                  {t("proof." + item.key + ".text")}
                  <ArrowRight
                    className="ml-1.5 inline h-3.5 w-3.5 text-accent-2 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-2 border-t border-divider pt-4 text-[10px] uppercase tracking-[0.15em] text-text/40 sm:flex-row sm:items-center sm:justify-between">
          <span>{t("visual.bottomline")}</span>
          <span className="text-text/50">{t("visual.signature")}</span>
        </div>
      </Container>
    </section>
  );
}
