// Arquitetura única da oferta — a mesma lista (e a mesma ordem) no menu do
// cabeçalho, na Home, em "O que fazemos", em "Quem somos" e no formulário de
// contato. Para adicionar ou renomear um serviço, comece por aqui.
export const SERVICES = [
  {
    slug: "infraestrutura",
    key: "infraestrutura",
    namespace: "ServiceInfraestrutura",
  },
  {
    slug: "automacoes",
    key: "automacoes",
    namespace: "ServiceAutomacoes",
  },
  {
    slug: "desenvolvimento-web",
    key: "desenvolvimentoWeb",
    namespace: "ServiceDesenvolvimentoWeb",
  },
  {
    slug: "saas-microsaas",
    key: "saasMicrosaas",
    namespace: "ServiceSaasMicrosaas",
  },
] as const;

export type ServiceKey = (typeof SERVICES)[number]["key"];
export type ServiceNamespace = (typeof SERVICES)[number]["namespace"];
