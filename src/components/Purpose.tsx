import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";

const principles = ["understand", "design", "document"] as const;

export function Purpose() {
  const t = useTranslations("Purpose");

  return (
    <section className="theme-light relative overflow-hidden bg-bg pb-16 pt-10 text-text sm:pt-14 lg:pb-24 lg:pt-16">
      <Container className="flex flex-wrap items-stretch gap-8 lg:gap-20">
        <div className="min-w-0 max-w-[40rem] flex-[1_1_34rem]">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-2">
            {t("eyebrow")}
          </p>

          <h2 className="mt-8 text-4xl font-bold leading-[1.02] tracking-[-0.02em] text-text sm:text-5xl lg:text-[5.5rem]">
            {t("titleLead")}
            <br />
            <span className="text-accent-2">{t("titleHighlight")}</span>
          </h2>

          <div className="mt-10 max-w-md space-y-5 text-base text-text/75 lg:ml-20">
            <p>{t("paragraph1")}</p>
            <p>{t("paragraph2")}</p>
          </div>

          <ol className="mt-10 max-w-lg divide-y divide-divider border-y border-divider lg:ml-20">
            {principles.map((key, index) => (
              <li key={key} className="flex gap-4 py-4">
                <span className="font-mono text-xs text-accent-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-text">
                    {t("principles." + key + ".title")}
                  </span>
                  <span className="mt-1 block text-sm text-text/70">
                    {t("principles." + key + ".body")}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-xs border-t border-divider pt-4 text-xs uppercase tracking-[0.15em] text-text/60 lg:ml-20">
            {t("visual.caption")}
          </p>
        </div>

        <div className="relative min-h-[26rem] min-w-0 flex-[1_1_22rem] self-stretch lg:min-h-[min(58vh,44rem)] lg:-mr-[calc(2rem+max(0px,(100vw-72rem)/2))]">
          <Image
            src="/img/richard-williams-aImqKqAq6I0-unsplash.jpg"
            alt={t("visual.imageAlt")}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover grayscale contrast-[1.05] brightness-[0.97]"
          />
        </div>
      </Container>
    </section>
  );
}
