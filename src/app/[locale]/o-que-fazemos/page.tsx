import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";
import { Closing } from "@/components/Closing";
import { Process } from "@/components/Process";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SERVICES } from "@/lib/services";
import { buildAlternates, buildOpenGraph } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ServicesIndex" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, "/o-que-fazemos"),
    openGraph: buildOpenGraph(locale, "/o-que-fazemos"),
  };
}

// Mesmos quatro serviços e o mesmo card da Home (src/lib/services.ts +
// ServiceCard): a oferta tem uma forma só no site. Depois dos cards, o método
// e uma chamada final — a página não termina mais nos cartões.
export default function ServicesIndexPage() {
  const t = useTranslations("ServicesIndex");

  return (
    <main className="theme-light bg-bg text-text">
      <section className="blueprint-grid border-b border-divider">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">{t("eyebrow")}</p>
            <div className="mt-6 h-px w-16 bg-accent" aria-hidden="true" />
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.25rem]">
              {t("title")}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-text/75">{t("lead")}</p>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service.key} slug={service.slug} headingLevel="h2" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Process surface="light" />
      <Closing />
    </main>
  );
}
