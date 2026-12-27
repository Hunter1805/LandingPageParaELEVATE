// Configuração de SEO por página.
// Usada em tempo de execução (hook useSeo) e no build (vite.config.ts),
// que gera um HTML estático por rota com as metatags corretas.

export const SITE_URL = "https://www.elevate.net.br";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export type RouteSeo = {
  path: string;
  title: string;
  description: string;
};

export const ROUTES_SEO: RouteSeo[] = [
  {
    path: "/",
    title: "Elevate | Conteúdo para saúde, sites e sistemas",
    description:
      "Conteúdo para clínicas e profissionais de saúde, sites e sistemas para empresas. Fale com a Elevate pelo WhatsApp.",
  },
  {
    path: "/sobre",
    title: "Sobre a Elevate | Conteúdo para saúde, sites e sistemas",
    description:
      "Conheça a Elevate: estratégia, conteúdo para clínicas e profissionais de saúde, sites e sistemas para empresas que querem crescer no digital.",
  },
  {
    path: "/servicos",
    title: "Serviços | Elevate – Sites, landing pages, e-commerce e sistemas",
    description:
      "Sites institucionais, landing pages, e-commerce e sistemas personalizados. Veja como a Elevate pode ajudar sua empresa ou clínica.",
  },
  {
    path: "/contato",
    title: "Contato | Elevate – Fale pelo WhatsApp",
    description:
      "Fale com a Elevate pelo WhatsApp ou e-mail e conte sobre o seu projeto de conteúdo, site ou sistema.",
  },
];

export const NOT_FOUND_SEO = {
  title: "Página não encontrada | Elevate",
  description: "A página que você procurou não existe ou foi movida.",
};

export function canonicalFor(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
