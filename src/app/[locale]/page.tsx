import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Purpose } from "@/components/Purpose";
import { Offer } from "@/components/Offer";
import { Process } from "@/components/Process";
import { Thoughts } from "@/components/Thoughts";
import { Contact } from "@/components/Contact";
import { buildAlternates, buildOpenGraph } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: buildAlternates(locale, ""),
    openGraph: buildOpenGraph(locale, ""),
  };
}

// Ritmo claro/escuro da Home (auditoria, seção 4): escuro só para marcar
// momentos — topo, faixa de método, contato e rodapé — e nunca duas seções
// escuras longas em sequência.
//   Hero (escuro) → Propósito (claro) → Serviços (claro) → Método (escuro)
//   → Insights (claro) → Contato (escuro) → Rodapé (escuro, no layout)
export default function Home() {
  return (
    <main>
      <Hero />
      <Purpose />
      <Offer />
      <Process />
      <Thoughts />
      <Contact />
    </main>
  );
}
