import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";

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
  const dark = surface === "dark";

  return (
    <section
      id="como-trabalhamos"
      className={
        (dark ? "theme-dark blueprint-grid " : "theme-light ") +
        "relative border-t border-divider bg-bg py-16 text-text sm:py-20 lg:py-24 "
      }
    >
      <div
        className="relative px-6 sm:px-10"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-accent-2">
              {t("eyebrow")}
            </p>
            <Heading className="mt-5 text-center text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl lg:text-[clamp(2.5rem,4.2vw,4rem)]">
              {t("title")}
            </Heading>
            <p className="mx-auto mt-5 max-w-xl text-center text-base text-text/70 sm:text-lg">
              {t("lead")}
            </p>
          </div>
        </Container>
      </div>

      <Container className="relative">
        <ol
          className={
            "mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          }
        >
          {steps.map((step, index) => (
            <li
              key={step}
              className="relative flex flex-col border border-divider bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-accent-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-divider" aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-2xl font-bold uppercase leading-[0.98] tracking-[-0.02em] sm:text-3xl lg:text-2xl xl:text-3xl">
                {t("steps." + step + ".title")}
              </h3>
              <p className="mt-4 mb-7 text-base leading-relaxed text-text/75">
                {t("steps." + step + ".body")}
              </p>

              <div className="mt-auto border-t border-divider pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-2">
                  {t("deliverableLabel")}
                </p>
                <p className="mt-2 text-base font-medium text-text">
                  {t("steps." + step + ".deliverable")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
