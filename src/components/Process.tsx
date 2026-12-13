"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/Container";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const steps = ["entender", "projetar", "construir", "evoluir"] as const;

/**
 * "Como trabalhamos".
 *
 * Desktop com movimento permitido (superfície escura): o cabeçalho fica fixo
 * numa coluna à esquerda (CSS sticky) e as quatro etapas descem numa coluna à
 * direita. O GSAP/ScrollTrigger só cuida do movimento sutil de cada cartão
 * (entra subindo e acende quando chega ao centro); nada é fixado por cima do
 * título, então não há sobreposição.
 *
 * Mobile, `prefers-reduced-motion`, sem JS ou superfície clara: grade estática
 * (1, 2 ou 4 colunas), sem animação.
 */
export function Process({
  surface = "dark",
  headingLevel = "h2",
}: {
  surface?: "dark" | "light";
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Process");
  const stageRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [animated, setAnimated] = useState(false);
  const Heading = headingLevel;
  const dark = surface === "dark";
  const split = dark && animated;

  useIsomorphicLayoutEffect(() => {
    if (!dark || !stageRef.current) {
      setAnimated(false);
      return;
    }

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        // Troca para o layout em duas colunas antes de medir as posições.
        setAnimated(true);
        return () => setAnimated(false);
      },
    );

    return () => media.revert();
  }, [dark]);

  // Roda depois que o layout em duas colunas já está no DOM.
  useIsomorphicLayoutEffect(() => {
    if (!split) return;

    const elements = cardRefs.current.filter(
      (element): element is HTMLLIElement => element !== null,
    );
    if (elements.length !== steps.length) return;

    const ctx = gsap.context(() => {
      elements.forEach((element) => {
        gsap.fromTo(
          element,
          { y: 56, autoAlpha: 0.35 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              end: "top 55%",
              scrub: true,
            },
          },
        );

        ScrollTrigger.create({
          trigger: element,
          start: "top 60%",
          end: "bottom 40%",
          toggleClass: { targets: element, className: "is-current" },
        });
      });
    }, stageRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [split]);

  const header = (
    <>
      <p
        className={
          "text-xs uppercase tracking-[0.2em] text-accent-2 " +
          (split ? "" : "text-center")
        }
      >
        {t("eyebrow")}
      </p>
      <Heading
        className={
          "mt-5 text-3xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-4xl " +
          (split
            ? "lg:text-[clamp(2.25rem,3.4vw,3.25rem)]"
            : "text-center lg:text-[clamp(2.5rem,4.2vw,4rem)]")
        }
      >
        {t("title")}
      </Heading>
      <p
        className={
          "mt-5 max-w-xl text-base text-text/70 sm:text-lg " +
          (split ? "" : "mx-auto text-center")
        }
      >
        {t("lead")}
      </p>
    </>
  );

  return (
    <section
      ref={stageRef}
      id="como-trabalhamos"
      className={
        (dark ? "theme-dark blueprint-grid " : "theme-light ") +
        "relative border-t border-divider bg-bg py-16 text-text sm:py-20 lg:py-24"
      }
    >
      <Container>
        <div
          className={
            split
              ? "grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-16 xl:gap-24"
              : ""
          }
        >
          <div className={split ? "self-start sticky top-32" : "mx-auto max-w-3xl"}>
            {header}
          </div>

          <ol
            className={
              split
                ? "flex flex-col gap-6"
                : "mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
            }
          >
            {steps.map((step, index) => (
              <li
                key={step}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className={
                  "process-card relative flex flex-col border border-divider bg-surface p-6 sm:p-7 " +
                  (split ? "lg:p-8 transition-colors duration-300" : "")
                }
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-accent-2">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-divider" aria-hidden="true" />
                </div>

                <h3
                  className={
                    "mt-6 text-2xl font-bold uppercase leading-[0.98] tracking-[-0.02em] sm:text-3xl " +
                    (split ? "" : "lg:text-2xl xl:text-3xl")
                  }
                >
                  {t("steps." + step + ".title")}
                </h3>
                <p className="mb-7 mt-4 text-base leading-relaxed text-text/75">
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
        </div>
      </Container>
    </section>
  );
}
