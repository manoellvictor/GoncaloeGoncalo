/**
 * Configuração central do site.
 *
 * Única fonte dos dados institucionais e de contato: header, home, rodapé,
 * /contato, /localizacao, botões de WhatsApp e dados estruturados (seo.ts)
 * leem daqui. Para mudar telefone, e-mail ou endereço, altere só este arquivo.
 */

export const siteConfig = {
  name: "Gonçalo & Gonçalo Advogados Associados",
  shortName: "Gonçalo & Gonçalo",
  tagline: "Mais que Direito. Resultados Duradouros.",
  description:
    "Escritório boutique que une tradição jurídica e visão contemporânea. Consultoria e contencioso para empresas e pessoas físicas.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://advocaciagoncalo.vercel.app",
} as const;

/** Dados de contato oficiais do escritório. */
export const contact = {
  phone: "(98) 98590-7369",
  phoneHref: "tel:+5598985907369",
  /** Formato internacional, usado nos dados estruturados (schema.org). */
  phoneE164: "+55 98 98590-7369",
  email: "advocacia@goncaloegoncalo.com",
  addressLine: "R. Enxovas, 41 - Calhau",
  addressStreet: "R. Enxovas, 41",
  addressDistrict: "Calhau",
  addressCity: "São Luís - MA",
  addressLocality: "São Luís",
  addressRegion: "MA",
  addressZip: "65071-530",
  whatsappNumber: "5598985907369",
  whatsappMessage: "Olá! Gostaria de falar com um especialista.",
  mapsEmbedQuery: "R. Enxovas, 41 - Calhau, São Luís - MA, 65071-530",
} as const;

export const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

/** Link para abrir o endereço no Google Maps (rodapé, CTA). */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  contact.mapsEmbedQuery,
)}`;

/**
 * Redes sociais — preencha a URL completa de cada perfil. Rede com `href`
 * vazio não é exibida (nem no rodapé, nem no schema.org).
 */
export const social: readonly {
  name: "LinkedIn" | "Instagram" | "YouTube";
  href: string;
}[] = [
  { name: "LinkedIn", href: "" },
  { name: "Instagram", href: "" },
  { name: "YouTube", href: "" },
];

/**
 * Áreas de atuação oficiais — define QUAIS áreas o site mostra e em que ordem
 * (menu, rodapé, home, /areas-de-atuacao e rotas /areas-de-atuacao/[slug]).
 *
 * O Supabase (`practice_areas`) só complementa o conteúdo de cada área (texto,
 * serviços, imagem) quando houver uma linha com o mesmo slug; área do banco que
 * não está nesta lista não é exibida. Sem banco, as páginas usam os dados daqui.
 *
 * `azulejo` é a faixa decorativa do card na home (ver components/ui/Azulejo.tsx).
 */
export const practiceAreas = [
  {
    slug: "direito-tributario",
    title: "Direito Tributário",
    shortDescription: "Planejamento e defesa fiscal para empresas e pessoas físicas.",
    icon: "receipt",
    azulejo: { padrao: "estrelas", fundo: "claro", dourado: false },
  },
  {
    slug: "direito-civil",
    title: "Direito Cível",
    shortDescription: "Obrigações, responsabilidade civil e proteção patrimonial.",
    icon: "scale",
    azulejo: { padrao: "circulos", fundo: "escuro", dourado: true },
  },
  {
    slug: "direito-imobiliario",
    title: "Direito Imobiliário",
    shortDescription: "Regularização de imóveis, compra e venda, usucapião e conflitos de posse e propriedade.",
    icon: "home",
    azulejo: { padrao: "flores", fundo: "claro", dourado: false },
  },
  {
    slug: "direito-empresarial",
    title: "Direito Empresarial",
    shortDescription: "Societário, governança e o dia a dia jurídico da empresa.",
    icon: "briefcase",
    azulejo: { padrao: "losangos", fundo: "claro", dourado: true },
  },
  {
    slug: "direito-administrativo",
    title: "Direito Administrativo",
    shortDescription: "Atuação perante a administração pública e em licitações.",
    icon: "landmark",
    azulejo: { padrao: "circulos", fundo: "claro", dourado: false },
  },
  {
    slug: "direito-trabalhista",
    title: "Direito Trabalhista",
    shortDescription: "Consultoria preventiva e defesa nas relações de trabalho.",
    icon: "hard-hat",
    azulejo: { padrao: "estrelas", fundo: "escuro", dourado: true },
  },
  {
    slug: "direito-do-agronegocio",
    title: "Direito do Agronegócio",
    shortDescription: "Segurança jurídica para o produtor rural e toda a cadeia do agro.",
    icon: "sprout",
    azulejo: { padrao: "flores", fundo: "escuro", dourado: true },
  },
] as const;

/**
 * Vídeo de apresentação que substitui a imagem de "Como atuamos" na página da
 * área. Arquivos em public/videos/areas/; `largura`/`altura` são as do MP4 já
 * na orientação de exibição (o player reserva a proporção antes de carregar).
 */
export type VideoArea = {
  src: string;
  poster: string;
  largura: number;
  altura: number;
  /** Nome acessível do player. */
  titulo: string;
  /**
   * Versões alternativas, em ordem de preferência, tentadas antes de `src`
   * (ex.: AV1, mais leve). O navegador usa a primeira cujo `type` (com
   * `codecs`) ele decodifica; `src` fica como reserva em H.264, que todos tocam.
   */
  alternativas?: readonly { src: string; type: string }[];
};

export const videosDasAreas: Readonly<Record<string, VideoArea>> = {
  "direito-do-agronegocio": {
    src: "/videos/areas/agronegocio-gustavo-morais.mp4",
    poster: "/videos/areas/agronegocio-gustavo-morais.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dr. Gustavo Morais fala sobre a atuação do escritório em Direito do Agronegócio",
  },
  "direito-trabalhista": {
    src: "/videos/areas/trabalhista-rafaela-felizardo.mp4",
    poster: "/videos/areas/trabalhista-rafaela-felizardo.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dra. Rafaela Felizardo fala sobre a atuação do escritório em Direito Trabalhista",
  },
  "direito-civil": {
    src: "/videos/areas/civel-brenda-frazao.mp4",
    poster: "/videos/areas/civel-brenda-frazao.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dra. Brenda Frazão fala sobre a atuação do escritório em Direito Civil",
  },
  "direito-empresarial": {
    src: "/videos/areas/empresarial-luiza-goncalo.mp4",
    poster: "/videos/areas/empresarial-luiza-goncalo.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dra. Luiza Gonçalo fala sobre a atuação do escritório em Direito Empresarial",
  },
  "direito-tributario": {
    src: "/videos/areas/tributario-paloma-goncalo.mp4",
    poster: "/videos/areas/tributario-paloma-goncalo.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dra. Paloma Gonçalo fala sobre a atuação do escritório em Direito Tributário",
  },
  "direito-administrativo": {
    src: "/videos/areas/administrativo-gabriel-veloso.mp4",
    poster: "/videos/areas/administrativo-gabriel-veloso.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dr. Gabriel Veloso fala sobre a atuação do escritório em Direito Administrativo",
  },
  "direito-imobiliario": {
    src: "/videos/areas/direito-imobiliario-dra-paloma.mp4",
    poster: "/videos/areas/direito-imobiliario-dra-paloma.jpg",
    largura: 1080,
    altura: 1920,
    titulo: "Dra. Paloma Gonçalo fala sobre a atuação do escritório em Direito Imobiliário",
  },
};

/**
 * Vídeo institucional da página Quem Somos: as sócias fundadoras contam a
 * história do escritório (6 min 49 s). Por ser longo, vai em AV1 (mais leve)
 * com reserva em H.264 para aparelhos sem decodificador AV1. Ambos 1080x1920,
 * com +faststart: começam a tocar antes de baixar o arquivo inteiro.
 */
export const videoInstitucional: VideoArea = {
  src: "/videos/institucional/historia-paloma-e-luiza.mp4",
  poster: "/videos/institucional/historia-paloma-e-luiza.jpg",
  largura: 1080,
  altura: 1920,
  titulo: "Dra. Paloma Gonçalo e Dra. Luiza Gonçalo contam a história do escritório",
  alternativas: [
    {
      src: "/videos/institucional/historia-paloma-e-luiza-av1.mp4",
      type: 'video/mp4; codecs="av01.0.08M.10"',
    },
  ],
};

/** Menu principal — ordem fixa em todas as páginas (padroes-de-projeto.md §4). */
export type NavItem = {
  label: string;
  href: string;
  /** Só "Áreas de Atuação" abre submenu com as especialidades (padroes §4). */
  hasDropdown?: boolean;
};

export const mainNav: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Quem Somos", href: "/quem-somos" },
  { label: "Áreas de Atuação", href: "/areas-de-atuacao", hasDropdown: true },
  { label: "Nosso Time", href: "/equipe" },
  { label: "Conteúdo Jurídico", href: "/artigos" },
  { label: "Contato", href: "/contato" },
];

/** Colunas do rodapé (prd.md §6.13). */
export const footerNav = {
  navegacao: [
    { label: "Início", href: "/" },
    { label: "Quem Somos", href: "/quem-somos" },
    { label: "Nosso Time", href: "/equipe" },
    { label: "Estrutura do Escritório", href: "/estrutura" },
    { label: "Áreas de Atuação", href: "/areas-de-atuacao" },
    { label: "Contato", href: "/contato" },
  ],
  conteudo: [
    { label: "Artigos", href: "/artigos" },
    { label: "Perguntas Frequentes", href: "/perguntas-frequentes" },
    { label: "WhatsApp e Localização", href: "/localizacao" },
  ],
  legal: [
    { label: "Políticas", href: "/politicas" },
    { label: "Privacidade", href: "/politicas#privacidade" },
    { label: "Cookies", href: "/politicas#cookies" },
    { label: "Termos", href: "/politicas#termos" },
  ],
} as const;
