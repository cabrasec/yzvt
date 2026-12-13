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
  const animationActive = dark && animated;

  useIsomorphicLayoutEffect(() => {
    if (!dark || !stageRef.current) {
      setAnimated(false);
      return;
    }

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const elements = cardRefs.current.filter(
          (element): element is HTMLLIElement => element !== null,
        );

        if (!stageRef.current || elements.length !== steps.length) return;

        // Four readable cards, with a small overlap, across roughly two viewports.
        const segmentDuration = 0.7;
        const overlap = 0.27;
        const travelPercent = 115;
        const totalUnits =
          segmentDuration * elements.length - overlap * (elements.length - 1);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: () => "+=" + window.innerHeight * totalUnits,
            scrub: true,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        const rate = (-2 * travelPercent) / segmentDuration;

        elements.forEach((element, index) => {
          const position = index * (segmentDuration - overlap);
          const startY = travelPercent - rate * position;
          const endY = startY + rate * totalUnits;

          timeline.fromTo(
            element,
            { yPercent: startY },
            { yPercent: endY, ease: "none", duration: totalUnits },
            0,
          );
        });

        // Keep a static grid until the animation is actually enabled. This
        // preserves a readable layout for reduced-motion users and no-JS cases.
        setAnimated(true);

        return () => {
          setAnimated(false);
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      },
    );

    return () => media.revert();
  }, [dark]);

  return (
    <section
      ref={stageRef}
      id="como-trabalhamos"
      className={
        (dark ? "theme-dark blueprint-grid " : "theme-light ") +
        "relative border-t border-divider bg-bg py-16 text-text sm:py-20 lg:py-24 " +
        (animationActive ? "lg:min-h-[100svh] lg:overflow-hidden" : "")
      }
    >
      <div
        className={
          "relative z-0 px-6 sm:px-10 " +
          (animationActive
            ? "lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center"
            : "")
        }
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

      <Container className={animationActive ? "relative z-10 lg:static" : "relative z-10"}>
        <ol
          className={
            "mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 " +
            (animationActive
              ? "lg:absolute lg:inset-0 lg:block lg:mt-0"
              : dark
                ? "lg:grid-cols-2"
                : "lg:grid-cols-4")
          }
        >
          {steps.map((step, index) => (
            <li
              key={step}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className={
                "relative flex flex-col border border-divider bg-surface p-6 sm:p-7 lg:p-8 " +
                (animationActive
                  ? "lg:absolute lg:top-[15vh] lg:w-[42%] lg:max-w-[34rem] " +
                    (index % 2 === 0 ? "lg:left-[6%]" : "lg:right-[6%]")
                  : "")
              }
              style={animationActive ? { zIndex: index + 1 } : undefined}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-accent-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-divider" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.14em] text-text/45">
                  {t("eyebrow")}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold uppercase leading-[0.98] tracking-[-0.02em] sm:text-3xl lg:text-4xl">
                {t("steps." + step + ".title")}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-text/75 sm:text-lg">
                {t("steps." + step + ".body")}
              </p>

              <div className="mt-7 border-t border-divider pt-5">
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
