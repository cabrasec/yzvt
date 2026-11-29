import { useLocale, useTranslations } from "next-intl";
import { INSIGHTS, type InsightKey } from "@/lib/insights";

// Linha editorial (autor · data · tempo de leitura) usada no topo dos artigos,
// no índice de Insights e nos cards da Home. A data só aparece quando
// `publishedAt` estiver preenchido em src/lib/insights.ts.
export function ArticleMeta({ insight, className = "" }: { insight: InsightKey; className?: string }) {
  const t = useTranslations("InsightsMeta");
  const locale = useLocale();
  const { readingMinutes, publishedAt } = INSIGHTS[insight];

  const date = publishedAt
    ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
        new Date(`${publishedAt}T12:00:00Z`),
      )
    : null;

  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm text-text/60 ${className}`}>
      <span>{t("byline")}</span>
      {date && (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={publishedAt}>{date}</time>
        </>
      )}
      <span aria-hidden="true">·</span>
      <span>{t("readingTime", { minutes: readingMinutes })}</span>
    </p>
  );
}
