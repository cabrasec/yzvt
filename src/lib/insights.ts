// Metadados editoriais de cada Insight: endereço, tempo de leitura e data.
// O tempo de leitura foi calculado pelo número de palavras do texto em
// português (~200 palavras por minuto, arredondado para cima).
//
// >>> publishedAt: preencha com a data real de publicação (AAAA-MM-DD). <<<
// Enquanto estiver vazio, a data simplesmente não aparece — o site mostra só
// autor e tempo de leitura.
export const INSIGHTS = {
  quandoPlanilha: {
    href: "/insights/quando-uma-planilha-deixa-de-ser-suficiente",
    readingMinutes: 4,
    publishedAt: "",
  },
  perdendoClientes: {
    href: "/insights/sua-empresa-esta-perdendo-clientes-por-nao-ter-uma-pagina-que-vende",
    readingMinutes: 4,
    publishedAt: "",
  },
  tarefasSozinhas: {
    href: "/insights/sua-empresa-ainda-depende-de-tarefas-que-poderiam-acontecer-sozinhas",
    readingMinutes: 4,
    publishedAt: "",
  },
  problemaInterno: {
    href: "/insights/e-se-um-problema-interno-pudesse-virar-um-produto",
    readingMinutes: 3,
    publishedAt: "",
  },
} as const;

export type InsightKey = keyof typeof INSIGHTS;
