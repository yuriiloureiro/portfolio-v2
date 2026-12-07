export type ProjectType = "institutional" | "ecommerce" | "landing" | "webapp";

export type Locale = "pt" | "en";

export interface ProjectContent {
  tagline: string;
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  type: ProjectType;
  year: number;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  thumb: string; // path em /public
  accentColor: string; // hex pra placeholder/glow
  featured: boolean;
  order: number;
  content: Record<Locale, ProjectContent>;
}

export const projects: Project[] = [
  {
    slug: "scaramuzzi",
    title: "Imobiliária Scaramuzzi",
    client: "Scaramuzzi",
    type: "institutional",
    year: 2026,
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://scaramuzzi-v2.vercel.app/",
    repoUrl: "https://github.com/yuriiloureiro/scaramuzzi-v2",
    thumb: "/work/scaramuzzi.webp",
    accentColor: "#C9A66B",
    featured: true,
    order: 3,
    content: {
      pt: {
        tagline: "Reengenharia premium para o mercado imobiliário do Rio.",
        challenge:
          "Criar uma experiência digital sofisticada que traduzisse a exclusividade e o luxo do mercado imobiliário do Rio de Janeiro, superando as limitações de uma plataforma legada e elevando a percepção da marca através de uma interface moderna, responsiva e de alta performance.",
        solution:
          "Desenvolvi uma reengenharia completa da interface utilizando Next.js, com foco em performance extrema, design minimalista e micro-interações refinadas via Framer Motion. A solução integra um sistema de busca inteligente na Hero Section que filtra imóveis em tempo real, garantindo uma experiência fluida e intuitiva tanto no desktop quanto no mobile, reforçando o posicionamento premium da Scaramuzzi.",
      },
      en: {
        tagline: "Premium re-engineering for Rio's real estate market.",
        challenge:
          "Build a sophisticated digital experience that conveys the exclusivity and luxury of Rio de Janeiro's real estate market, overcoming the limitations of a legacy platform and elevating brand perception through a modern, responsive and high-performance interface.",
        solution:
          "I led a full interface re-engineering with Next.js, focused on extreme performance, minimal design and refined micro-interactions via Framer Motion. The solution integrates a smart search in the Hero that filters listings in real time, delivering a fluid and intuitive experience on desktop and mobile, reinforcing Scaramuzzi's premium positioning.",
      },
    },
  },
  {
    slug: "caixinha-2026",
    title: "Caixinha 2026",
    client: "Família Loureiro",
    type: "webapp",
    year: 2026,
    stack: ["React", "PHP", "MySQL", "Tailwind CSS"],
    liveUrl: "https://caixinha2026.loureiroyuri.com.br/",
    repoUrl: "https://github.com/yuriiloureiro/caixinha2026",
    thumb: "/work/caixinha-2026.webp",
    accentColor: "#D4F542",
    featured: true,
    order: 4,
    content: {
      pt: {
        tagline: "Dashboard full-stack de economia coletiva familiar.",
        challenge:
          "Transformar uma planilha complexa de economia coletiva familiar em uma interface simples, intuitiva e motivadora. O desafio era garantir que qualquer membro da família, independente da afinidade com tecnologia, pudesse acompanhar suas metas e contribuições sem necessidade de treinamento.",
        solution:
          "Desenvolvimento de um dashboard Full-Stack em tempo real com sistema de autenticação multi-usuário. A solução inclui tracking visual de contribuições mensais, controle dinâmico de cotas e cálculos automáticos de metas e pendências. O foco total foi em usabilidade mobile-first e clareza visual para estimular o engajamento dos participantes.",
      },
      en: {
        tagline: "Full-stack dashboard for collective family savings.",
        challenge:
          "Turn a complex collective-savings spreadsheet into a simple, intuitive and motivating interface. The challenge was to make sure any family member — regardless of tech affinity — could track goals and contributions without any onboarding.",
        solution:
          "Built a real-time Full-Stack dashboard with multi-user authentication. It includes visual tracking of monthly contributions, dynamic quota control and automatic goal/pending calculations. Full focus on mobile-first usability and visual clarity to drive engagement.",
      },
    },
  },
  {
    slug: "folego",
    title: "Fôlego",
    client: "Projeto autoral",
    type: "ecommerce",
    year: 2026,
    stack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Shopify Storefront API",
      "Customer Account API",
      "Vercel",
    ],
    liveUrl: "https://folego.studiosaimiri.com",
    repoUrl: "https://github.com/yuriiloureiro/folego",
    thumb: "/work/folego.webp",
    accentColor: "#FF5A1F",
    featured: true,
    order: 1,
    content: {
      pt: {
        tagline:
          "E-commerce headless com Next.js e Shopify, do catálogo à conta do cliente.",
        challenge:
          "Mostrar como uma loja moderna pode ter design editorial próprio sem abrir mão de performance, segurança e acessibilidade. A marca é fictícia, criada para este portfólio, com pagamentos em modo de teste.",
        solution:
          "Desenvolvi o front-end em Next.js integrado às APIs da Shopify: catálogo, busca, carrinho, checkout e área do cliente com login OAuth, pedidos e endereços. Os tokens ficam em cookies httpOnly. No PageSpeed (dezembro de 2026): 95 em performance no mobile, 99 no desktop e 100 em acessibilidade, boas práticas e SEO.",
      },
      en: {
        tagline:
          "Headless e-commerce with Next.js and Shopify, from catalog to customer account.",
        challenge:
          "Show that a modern store can have a distinctive editorial design without giving up performance, security or accessibility. The brand is fictional, created for this portfolio, with payments in test mode.",
        solution:
          "I built the front end in Next.js on top of Shopify's APIs: catalog, search, cart, checkout and a customer area with OAuth sign-in, orders and addresses. Tokens live in httpOnly cookies. PageSpeed (December 2026): 95 performance on mobile, 99 on desktop, and 100 in accessibility, best practices and SEO.",
      },
    },
  },
  {
    slug: "news-explorer",
    title: "News Explorer",
    client: "TripleTen (projeto final)",
    type: "webapp",
    year: 2026,
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Vite"],
    liveUrl: "https://news-explorer-frontend-gamma.vercel.app/",
    repoUrl: "https://github.com/yuriiloureiro/news-explorer-frontend",
    thumb: "/work/news-explorer.webp",
    accentColor: "#2F71E5",
    featured: true,
    order: 2,
    content: {
      pt: {
        tagline:
          "Aplicação full stack para buscar, salvar e organizar notícias.",
        challenge:
          "Construir uma aplicação completa, do front-end à API, em que cada usuário pesquisa notícias por palavra-chave e guarda os artigos na própria conta com segurança.",
        solution:
          "Criei a interface em React, responsiva e com rota protegida, e uma API própria em Node.js, Express e MongoDB, com autenticação JWT, senhas em hash, validação de dados, tratamento central de erros e logs. Front-end na Vercel e API no Render.",
      },
      en: {
        tagline: "Full-stack app to search, save and organize news.",
        challenge:
          "Build a complete application, from front end to API, where each user searches news by keyword and securely keeps articles in their own account.",
        solution:
          "I built a responsive React interface with a protected route, plus my own API with Node.js, Express and MongoDB, featuring JWT authentication, hashed passwords, data validation, centralized error handling and logging. Front end on Vercel, API on Render.",
      },
    },
  },
];

// Helpers
export function getFeaturedProjects() {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs() {
  return projects.map((p) => p.slug);
}

export function getNextProject(currentSlug: string) {
  const list = getFeaturedProjects();
  const currentIndex = list.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) return list[0];
  const nextIndex = (currentIndex + 1) % list.length;
  return list[nextIndex];
}
