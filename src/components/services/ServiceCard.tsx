import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ServiceKey } from "@/lib/services";
import { ServiceDiagram } from "@/components/services/ServiceDiagram";

// Um card por serviço: mini-diagrama, nome, uma frase na língua de quem
// compra, três exemplos e o link para a página do serviço. Mesmo card na
// Home e em "O que fazemos" — a oferta tem uma forma só no site inteiro.
export function ServiceCard({
  service,
  slug,
  headingLevel = "h3",
}: {
  service: ServiceKey;
  slug: string;
  headingLevel?: "h2" | "h3";
}) {
  const t = useTranslations("Offer");
  const examples = t.raw(`services.${service}.examples`) as string[];
  const Heading = headingLevel;

  return (
    <Link
      href={`/o-que-fazemos/${slug}`}
      className="group flex h-full flex-col border border-divider bg-surface p-6 text-text no-underline transition-colors duration-200 hover:border-accent-2 sm:p-7"
    >
      <ServiceDiagram service={service} className="-ml-1" />
      <Heading className="mt-6 text-xl font-bold leading-snug tracking-[-0.01em] text-text transition-colors duration-200 group-hover:text-accent-2">
        {t(`services.${service}.name`)}
      </Heading>
      <p className="mt-3 text-base text-text/75">{t(`services.${service}.line`)}</p>
      <ul className="mt-5 space-y-2 border-t border-divider pt-5">
        {examples.map((example) => (
          <li key={example} className="flex gap-3 text-sm text-text/70">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" aria-hidden="true" />
            {example}
          </li>
        ))}
      </ul>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent-2">
        {t("viewService")}
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
