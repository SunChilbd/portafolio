export type Lang = "en" | "es";

export const ui = {
  en: {
    meta: {
      title: "Emanuel Barrera — Full-Stack Developer",
      description:
        "Full-stack developer shipping ERPs, mobile commerce, and SUNAT e-invoicing integrations for Peruvian and LATAM clients.",
    },
    nav: {
      featured: "Featured",
      more: "More",
      stack: "Stack",
      contact: "Contact",
      languageToggle: "ES",
      languageToggleHref: "/es/",
      languageToggleAria: "Ver en español",
    },
    hero: {
      eyebrow: "Full-Stack Developer · Peru",
      titleA: "I ship business software",
      titleEmphasis: "end-to-end",
      titleB: "for Peruvian SMBs.",
      subtitle:
        "ERPs, sales and delivery mobile apps, and SUNAT electronic-invoicing integrations — built with Java / Spring Boot, React / TypeScript, PostgreSQL, and recently Go.",
      ctaProjects: "See projects",
      ctaContact: "Get in touch",
      ctaGithub: "GitHub",
    },
    featured: {
      eyebrow: "Featured",
      title: "The work I'd show a recruiter first",
      badge: "Featured",
      roleLabel: "Role:",
    },
    projects: {
      eyebrow: "More projects",
      title: "Other work worth mentioning",
      featuredBadge: "Featured",
      roleLabel: "Role:",
    },
    stack: {
      eyebrow: "Stack",
      title: "What I work with",
      groups: {
        Backend: "Backend",
        Frontend: "Frontend",
        Mobile: "Mobile",
        "Data & infra": "Data & infra",
        Domain: "Domain",
        Tooling: "Tooling",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something.",
      subtitle:
        "Open to full-stack roles, freelance engagements, and collaborations around ERPs, e-invoicing, or LATAM-market fintech.",
      whatsappLabel: "WhatsApp · +51 910 349 338",
      footer: "Built with Astro + Tailwind",
    },
  },
  es: {
    meta: {
      title: "Emanuel Barrera — Desarrollador Full-Stack",
      description:
        "Desarrollador full-stack que entrega ERPs, apps de ventas y delivery, e integraciones de facturación electrónica SUNAT para clientes peruanos y de LATAM.",
    },
    nav: {
      featured: "Destacados",
      more: "Más",
      stack: "Stack",
      contact: "Contacto",
      languageToggle: "EN",
      languageToggleHref: "/",
      languageToggleAria: "View in English",
    },
    hero: {
      eyebrow: "Desarrollador Full-Stack · Perú",
      titleA: "Entrego software de negocio",
      titleEmphasis: "de extremo a extremo",
      titleB: "para pymes peruanas.",
      subtitle:
        "ERPs, apps móviles de ventas y delivery, e integraciones de facturación electrónica SUNAT — con Java / Spring Boot, React / TypeScript, PostgreSQL, y últimamente Go.",
      ctaProjects: "Ver proyectos",
      ctaContact: "Conversemos",
      ctaGithub: "GitHub",
    },
    featured: {
      eyebrow: "Destacados",
      title: "Lo primero que le mostraría a un reclutador",
      badge: "Destacado",
      roleLabel: "Rol:",
    },
    projects: {
      eyebrow: "Más proyectos",
      title: "Otros trabajos que vale la pena mencionar",
      featuredBadge: "Destacado",
      roleLabel: "Rol:",
    },
    stack: {
      eyebrow: "Stack",
      title: "Con qué trabajo",
      groups: {
        Backend: "Backend",
        Frontend: "Frontend",
        Mobile: "Mobile",
        "Data & infra": "Datos e infraestructura",
        Domain: "Dominio",
        Tooling: "Herramientas",
      },
    },
    contact: {
      eyebrow: "Contacto",
      title: "Construyamos algo.",
      subtitle:
        "Abierto a roles full-stack, proyectos freelance y colaboraciones en ERPs, facturación electrónica o fintech para LATAM.",
      whatsappLabel: "WhatsApp · +51 910 349 338",
      footer: "Hecho con Astro + Tailwind",
    },
  },
} as const;

export type UiStrings = (typeof ui)["en"];
