import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { buttonClasses } from "@/components/Button";
import { FlowChain } from "@/components/insights/FlowChain";
import { Link } from "@/i18n/navigation";
import { Process } from "@/components/Process";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SERVICES } from "@/lib/services";
import { buildAlternates, buildOpenGraph } from "@/lib/site";

// Nenhum número, cliente, equipe ou case é citado nesta página — apenas o
// posicionamento que já existe no site (Home, Insights). FlowChain é
// reaproveitado do sistema dos Insights para as duas composições de linha
// (não são passos sequenciais estritos, mas a mesma gramática de espinha +
// nós já aprovada serve bem para "relação entre conceitos").

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "QuemSomos" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: buildAlternates(locale, "/quem-somos"),
    openGraph: buildOpenGraph(locale, "/quem-somos"),
  };
}


export default function QuemSomosPage() {
  const t = useTranslations("QuemSomos");
  // Mesmas etapas do bloco de método: uma só linguagem para o processo.
  const tProcess = useTranslations("Process");

  return (
    <main className="theme-light bg-bg text-text">
      {/* HERO */}
      <section className="border-b border-divider">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">{t("heroEyebrow")}</p>
            <div className="mt-6 h-px w-16 bg-accent" aria-hidden="true" />
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.25rem]">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-text/75">{t("heroLead")}</p>
          </div>
        </Container>
      </section>

      {/* COMO PENSAMOS */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.01em] sm:text-4xl">
                {t("comoPensamosTitle")}
              </h2>
              <div className="mt-8 space-y-5 text-lg text-text/75">
                <p>{t("comoPensamosParagraph1")}</p>
                <p>{t("comoPensamosParagraph2")}</p>
              </div>
            </div>

            <div className="mt-14 lg:mt-0 lg:flex lg:items-center">
              <FlowChain
                steps={[
                  tProcess("steps.entender.title"),
                  tProcess("steps.projetar.title"),
                  tProcess("steps.construir.title"),
                  tProcess("steps.evoluir.title"),
                ]}
                className="w-full max-w-sm"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* O QUE FAZEMOS — os mesmos quatro serviços do menu, da Home e do
          formulário (antes esta página tinha uma terceira taxonomia). */}
      <section className="border-t border-divider py-16 sm:py-20 lg:py-24">
        <Container>
          <p className="text-xs uppercase tracking-[0.2em] text-accent-2">
            {t("oQueFazemosEyebrow")}
          </p>
          <h2 className="mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-[-0.01em] sm:text-4xl">
            {t("oQueFazemosTitle")}
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service.key} slug={service.slug} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* NOSSA FORMA DE TRABALHAR — mesmo bloco de método da Home, com
          entregáveis por etapa, no lugar da lista em texto pequeno. */}
      <Process surface="light" />

      {/* ENCERRAMENTO */}
      <section className="theme-dark border-t border-divider bg-bg py-24 text-text sm:py-32">
        <Container>
          <div className="max-w-2xl">
            <div className="mb-6 h-px w-16 bg-accent-2" aria-hidden="true" />
            <p className="text-3xl font-bold leading-[1.15] tracking-[-0.01em] sm:text-4xl lg:text-5xl">
              {t("closingLine1")}
            </p>
            <p className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.01em] text-accent-2 sm:text-4xl lg:text-5xl">
              {t("closingLine2")}
            </p>

            <Link href="/#contato" className={`${buttonClasses("primary")} mt-10`}>
              {t("ctaContact")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
