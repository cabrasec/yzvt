import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/Container";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Link } from "@/i18n/navigation";
import { SERVICES } from "@/lib/services";

// Seção de serviços da Home. Substitui a antiga rolagem fixa de ~2.000 px
// (Process com pin do GSAP) por uma grade em fundo claro: a oferta inteira
// cabe numa tela, e o título da seção seguinte deixa de ficar escondido.
export function Offer() {
  const t = useTranslations("Offer");

  return (
    <section id="servicos" className="theme-light scroll-mt-28 border-t border-divider bg-bg py-20 text-text sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-2">{t("eyebrow")}</p>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-text/75">{t("lead")}</p>
          </div>
          <Link
            href="/o-que-fazemos"
            className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-accent-2 no-underline lg:self-auto"
          >
            {t("viewAll")}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service.key} slug={service.slug} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
