import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";

// Metodologia: as quatro etapas com o que acontece em cada uma e o que o
// cliente recebe. Antes vivia escondida em "Quem somos" como texto de 12 px;
// agora aparece na Home (faixa escura), em "O que fazemos", em cada página
// de serviço e em "Quem somos" (claro).
const steps = ["entender", "projetar", "construir", "evoluir"] as const;

export function Process({
  surface = "dark",
  headingLevel = "h2",
}: {
  surface?: "dark" | "light";
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Process");
  const Heading = headingLevel;

  return (
    <section
      id="como-trabalhamos"
      className={`${surface === "dark" ? "theme-dark blueprint-grid" : "theme-light"} scroll-mt-28 border-t border-divider bg-bg py-20 text-text sm:py-24 lg:py-28`}
    >
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-2">{t("eyebrow")}</p>
          <Heading className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            {t("title")}
          </Heading>
          <p className="mt-6 max-w-xl text-lg text-text/75">{t("lead")}</p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-divider bg-divider sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step} className="flex flex-col bg-bg p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-accent-2">{String(index + 1).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-divider" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xl font-bold tracking-[-0.01em]">{t(`steps.${step}.title`)}</p>
              <p className="mt-3 text-base text-text/75">{t(`steps.${step}.body`)}</p>
              <div className="mt-auto pt-6">
                <p className="border-t border-divider pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-text/60">
                  {t("deliverableLabel")}
                </p>
                <p className="mt-2 text-base font-medium text-text">{t(`steps.${step}.deliverable`)}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-2xl text-sm text-text/60">{t("note")}</p>
      </Container>
    </section>
  );
}
