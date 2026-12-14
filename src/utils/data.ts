/**
 * Static, bilingual portfolio data. Replaces the original Contentful GraphQL
 * sources. Each `get*(lang)` builds the array in the requested language, reusing
 * the ambient `Contentful.*` / `Queries.*` shapes so the card components render
 * unchanged. Swap URLs / add real project logos later.
 */

import type { Language } from "utils/i18n/LanguageContext"

type L = Record<Language, string>

// Placeholder logo/thumb until real project images are dropped in.
const placeholderLogoUrl = "example.com/images/global/LogoLight.svg"

// ---------------------------------------------------------------------------
// Projects (homepage "featured" + /portfolio grid), reuses Contentful.CompanyNode
// ---------------------------------------------------------------------------
const makeProject = (
  name: string,
  url: string,
  description: string,
  image: string | null,
  tech: readonly string[]
): Contentful.CompanyNode => ({
  name,
  url,
  description: { description },
  // Browser-framed screenshot preview (public/ path); falls back to the tinted
  // placeholder logo when no screenshot exists yet.
  image,
  tech,
  logo: {
    description: `${name}`,
    file: {
      url: placeholderLogoUrl,
      details: { image: { width: 500, height: 150 } },
    },
  },
})

const PROJECTS: {
  name: string
  url: string
  description: L
  image: string | null
  tech: readonly string[]
}[] = [
  {
    name: "ProOps",
    url: "https://proops.com.br/",
    image: "/images/projects/proops.webp",
    tech: ["Next.js", "TypeScript", "Firebase", "Cloud Run"],
    description: {
      pt: "ERP SaaS multi-tenant para empresas de serviço, em produção com clientes pagantes: propostas em PDF, CRM em kanban, fluxo de caixa, pagamentos integrados e a Lia, assistente de IA.",
      en: "Multi-tenant SaaS ERP for service businesses, in production with paying customers: PDF proposals, kanban CRM, cash flow, integrated payments and Lia, an AI assistant.",
    },
  },
  {
    name: "SoftCode",
    url: "https://softcodedev.com.br/",
    image: "/images/projects/softcode.webp",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    description: {
      pt: "Site da software house que fundei com um sócio, que entrega projetos web sob demanda. Design moderno, animações e foco em performance.",
      en: "Site for the software house I co-founded with a partner, which delivers web projects on demand. Modern, animated design focused on performance.",
    },
  },
  {
    name: "Barba Log",
    url: "https://www.barbalog.com.br/",
    image: "/images/projects/barbalog.webp",
    tech: ["SoftCode", "Next.js", "TypeScript", "Tailwind"],
    description: {
      pt: "Site institucional para uma consultoria em logística e supply chain, entregue pela SoftCode.",
      en: "Institutional site for a logistics and supply-chain consultancy, delivered by SoftCode.",
    },
  },
  {
    name: "Lyft Connect",
    url: "https://lyftconnect.com.br/",
    image: "/images/projects/lyftconnect.webp",
    tech: ["SoftCode", "Next.js", "React", "Tailwind"],
    description: {
      pt: "Site para uma empresa de automação residencial, apresentando serviços de casa inteligente com visual moderno. Entregue pela SoftCode.",
      en: "Site for a home-automation company, showcasing smart-home services with a modern look. Delivered by SoftCode.",
    },
  },
  {
    name: "Scai do Sul",
    url: "https://www.scaisul.com.br/",
    image: "/images/projects/scaisul.webp",
    tech: ["SoftCode", "Next.js", "Tailwind"],
    description: {
      pt: "Site e catálogo técnico de uma metalúrgica gaúcha com 51 anos de mercado, que atende indústria e saneamento em todo o Brasil, com página por linha de produto e pedido de orçamento. Entregue pela SoftCode.",
      en: "Site and technical catalog for a metalworking company with 51 years in business, serving industry and sanitation across Brazil, with a page per product line and quote requests. Delivered by SoftCode.",
    },
  },
  {
    name: "Corretor Bastos",
    url: "https://corretorbastos.com.br/",
    image: "/images/projects/corretorbastos.webp",
    tech: ["SoftCode", "Next.js", "Tailwind"],
    description: {
      pt: "Site de um corretor de imóveis em Porto Alegre, com vitrine, busca e favoritos, e um painel administrativo completo: ele edita os textos do site e cria, edita, remove e destaca anúncios. Entregue pela SoftCode.",
      en: "Site for a real estate broker in Porto Alegre, with a showcase, search and favorites, plus a full admin panel: he edits the site's copy and creates, edits, removes and features listings. Delivered by SoftCode.",
    },
  },
  {
    name: "Confeitaria da Ge",
    url: "https://confeitaria-ge.vercel.app/",
    image: "/images/projects/confeitaria-ge.webp",
    tech: ["Next.js", "Tailwind", "Vercel"],
    description: {
      pt: "Plataforma web para uma confeitaria artesanal, com catálogo de produtos interativo e design responsivo.",
      en: "Web platform for an artisanal bakery, with an interactive product catalog and a responsive design.",
    },
  },
]

export const getProjects = (lang: Language): Contentful.CompanyNodes =>
  PROJECTS.map(p =>
    makeProject(p.name, p.url, p.description[lang], p.image, p.tech)
  )

// ---------------------------------------------------------------------------
// Experience (the /about page + its cards), reuses Contentful.TeamMemberNode
// ---------------------------------------------------------------------------
const makeExperience = (
  name: string,
  title: string,
  description: string,
  link: string,
  logo: string,
  logoCover: boolean
): Contentful.TeamMemberNode => ({
  name,
  title,
  linkedin: link,
  headshot: null, // Card skips the <img> when null
  description: { description },
  logo,
  logoCover,
})

const EXPERIENCES: {
  name: string
  title: L
  description: L
  link: string
  logo: string
  logoCover: boolean
}[] = [
  {
    name: "DB Server",
    title: {
      pt: "Desenvolvedor · desde 2026",
      en: "Developer · since 2026",
    },
    description: {
      pt: "Alocado no Banrisul, no time de Cartões de Crédito do aplicativo usado por mais de 500 mil pessoas por mês: nova Área de Faturas e jornada de Limites PJ. C#, .NET, JavaScript, jQuery, IBM Db2 e Oracle.",
      en: "Placed at Banrisul, on the Credit Cards team of an app used by over 500,000 people a month: the new Invoices area and the business-card Limits journey. C#, .NET, JavaScript, jQuery, IBM Db2 and Oracle.",
    },
    link: "https://www.linkedin.com/in/mauriciokrziminski/",
    logo: "/images/about/logos/dbserver.webp",
    logoCover: false,
  },
  {
    name: "ProOps",
    title: {
      pt: "Cofundador e Desenvolvedor · desde 2025",
      en: "Co-founder and Developer · since 2025",
    },
    description: {
      pt: "ERP SaaS em produção com clientes pagantes, tocado por três sócios e dois desenvolvedores. Arquitetura multi-tenant com LGPD, integrações com Stripe, Asaas, Google Calendar e WhatsApp, e a Lia, assistente de IA.",
      en: "A SaaS ERP in production with paying customers, run by three partners and two developers. Multi-tenant, LGPD-compliant architecture, Stripe, Asaas, Google Calendar and WhatsApp integrations, and Lia, an AI assistant.",
    },
    link: "https://proops.com.br/",
    logo: "/images/about/logos/proops.webp",
    logoCover: false,
  },
  {
    name: "Banrisul",
    title: {
      pt: "Desenvolvedor de Sistemas (Estágio) · 2024 a 2026",
      en: "Systems Developer (Intern) · 2024 to 2026",
    },
    description: {
      pt: "Modernização do aplicativo usado por mais de 500 mil pessoas por mês: Banrisaque, localização dos Banripontos, Novo Extrato, Contracheque e Menu de Comprovantes. C#, .NET, JavaScript, jQuery, IBM Db2 e Oracle.",
      en: "Modernizing an app used by over 500,000 people a month: Banrisaque, Banriponto locator, new Statement, Payslip and Receipts menu. C#, .NET, JavaScript, jQuery, IBM Db2 and Oracle.",
    },
    link: "https://www.linkedin.com/in/mauriciokrziminski/",
    logo: "/images/about/logos/banrisul.webp",
    logoCover: false,
  },
  {
    name: "SoftCode",
    title: {
      pt: "Cofundador e Desenvolvedor · desde 2026",
      en: "Co-founder and Developer · since 2026",
    },
    description: {
      pt: "Software house que fundei com um sócio, da definição de escopo com o cliente ao deploy e à manutenção. Entregas: Barba Log, Lyft Connect, Scai do Sul e Corretor Bastos.",
      en: "A software house I co-founded with a partner, from scoping with the client to deploy and maintenance. Delivered: Barba Log, Lyft Connect, Scai do Sul and Corretor Bastos.",
    },
    link: "https://softcodedev.com.br/",
    logo: "/images/about/logos/softcode.webp",
    logoCover: false,
  },
  {
    name: "Hackatona Tecnopuc",
    title: {
      pt: "3º Lugar · 2025",
      en: "3rd Place · 2025",
    },
    description: {
      pt: "8ª Hackatona de Engenharia de Software da Escola Politécnica da PUCRS, equipe Thinking Heads: app mobile em Swift e back-end em Go para um desafio real.",
      en: "8th Software Engineering Hackathon at PUCRS's School of Technology, team Thinking Heads: a Swift mobile app and a Go back-end for a real-world challenge.",
    },
    link: "https://github.com/MauricioKrziminski",
    logo: "/images/about/logos/hackatona.webp",
    logoCover: false,
  },
  {
    name: "PUCRS",
    title: {
      pt: "Eng. de Software · 2022 a 2026",
      en: "Software Engineering · 2022 to 2026",
    },
    description: {
      pt: "Bacharelado em Engenharia de Software: arquitetura de sistemas, bancos de dados, desenvolvimento web/mobile e metodologias ágeis.",
      en: "Bachelor's in Software Engineering: system architecture, databases, web/mobile development and agile methodologies.",
    },
    link: "https://www.linkedin.com/in/mauriciokrziminski/",
    logo: "/images/about/logos/pucrs.webp",
    logoCover: false,
  },
]

export const getExperiences = (lang: Language): Contentful.TeamMemberNodes =>
  EXPERIENCES.map(e =>
    makeExperience(
      e.name,
      e.title[lang],
      e.description[lang],
      e.link,
      e.logo,
      e.logoCover
    )
  )

// ---------------------------------------------------------------------------
// Stats (homepage Tagline cards), reuses Queries.FactNode (stat + description)
// ---------------------------------------------------------------------------
const STATS: { id: string; stat: L; description: L }[] = [
  {
    id: "1",
    stat: { pt: "3º", en: "3rd" },
    description: {
      pt: "lugar na Hackatona Tecnopuc",
      en: "place at the Tecnopuc Hackathon",
    },
  },
  {
    id: "2",
    stat: { pt: "500 mil+", en: "500k+" },
    description: {
      pt: "pessoas por mês usam o app do Banrisul em que trabalho",
      en: "people a month use the Banrisul app I work on",
    },
  },
  {
    id: "3",
    stat: { pt: "1", en: "1" },
    description: {
      pt: "SaaS próprio em produção, com clientes pagantes",
      en: "SaaS of my own in production, with paying customers",
    },
  },
]

export const getStats = (lang: Language): Queries.FactNode[] =>
  STATS.map(s => ({
    id: s.id,
    fullFact: null,
    stat: s.stat[lang],
    statisticDescription: s.description[lang],
  }))
