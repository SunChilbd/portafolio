import type { Lang } from "../i18n/ui";

export type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type Showcase =
  | { kind: "web"; hero: Screenshot; thumbnails: Screenshot[] }
  | { kind: "mobile"; screens: Screenshot[] };

export type ProjectContent = {
  title: string;
  tagline: string;
  description: string;
  role: string;
};

export type Project = {
  slug: string;
  period: string;
  stack: string[];
  highlight?: boolean;
  link?: { label: string; href: string };
  showcase?: Showcase;
  en: ProjectContent;
  es: ProjectContent;
};

export const projects: Project[] = [
  {
    slug: "quipu",
    period: "2026 – present",
    stack: ["Go", "Fiber", "PostgreSQL 16", "React 19", "TypeScript", "Tailwind"],
    highlight: true,
    en: {
      title: "Quipu ERP",
      tagline: "My own product — an ERP built for Peruvian small businesses",
      description:
        "Quipu turns a shop's messy day — receivables, bank movements, petty cash, daily close — into a single transactional flow. One payment updates everything at once, so owners don't have to reconcile three spreadsheets at night. Built in Go on raw SQL for speed, with a bilingual React 19 front-end across 28 pages.",
      role: "Founder and sole developer",
    },
    es: {
      title: "Quipu ERP",
      tagline: "Mi propio producto — un ERP hecho para pequeñas empresas peruanas",
      description:
        "Quipu convierte el día caótico de un negocio — cuentas por cobrar, movimientos bancarios, caja chica, cierre diario — en un único flujo transaccional. Un solo pago actualiza todo a la vez, para que los dueños no tengan que reconciliar tres hojas de cálculo de noche. Hecho en Go sobre SQL directo para velocidad, con un front-end bilingüe en React 19 de 28 páginas.",
      role: "Fundador y único desarrollador",
    },
    showcase: {
      kind: "web",
      hero: { src: "/projects/quipu/01.png", alt: "Quipu — Sales view with KPI cards", caption: "Ventas" },
      thumbnails: [
        { src: "/projects/quipu/02.png", alt: "Quipu — Daily control with income and expense breakdown", caption: "Control diario" },
        { src: "/projects/quipu/03.png", alt: "Quipu — Bank accounts and balances", caption: "Bancos / saldos" },
        { src: "/projects/quipu/04.png", alt: "Quipu — System flow diagram", caption: "Flujo del sistema" },
      ],
    },
  },
  {
    slug: "pm-mates",
    period: "2024 – present",
    stack: ["Java 21", "Spring Boot 3.5", "Spring AOP", "Aurora DSQL", "React 19", "TanStack Query", "Zod"],
    highlight: true,
    en: {
      title: "PM Mates — Martial-arts gym platform",
      tagline: "The system that runs a Muay Thai / MMA / Boxing gym day to day",
      description:
        "A production platform that handles everything a gym's front desk does: registering clients, selling memberships, enrolling them in classes, taking payments, and tracking attendance. The tricky parts were the concurrency (two people grabbing the last seat in a class at the same time) and the audit — who did what, and when — which I solved with optimistic locking and a custom AOP security layer.",
      role: "Full-stack developer (backend + frontend)",
    },
    es: {
      title: "PM Mates — Plataforma para gimnasio de artes marciales",
      tagline: "El sistema que opera un gimnasio de Muay Thai / MMA / Boxeo día a día",
      description:
        "Plataforma en producción que hace todo lo que hace la recepción de un gimnasio: registrar clientes, vender membresías, inscribirlos a clases, cobrar pagos y controlar asistencia. Lo complicado fue la concurrencia (dos personas tomando el último cupo de una clase al mismo tiempo) y la auditoría — quién hizo qué y cuándo — que resolví con optimistic locking y una capa de seguridad AOP personalizada.",
      role: "Desarrollador full-stack (backend + frontend)",
    },
    showcase: {
      kind: "web",
      hero: { src: "/projects/pm-mates/01.png", alt: "PM Mates — Welcome dashboard with all modules", caption: "Dashboard" },
      thumbnails: [
        { src: "/projects/pm-mates/02.png", alt: "PM Mates — Follow-up management", caption: "Seguimientos" },
        { src: "/projects/pm-mates/03.png", alt: "PM Mates — Enrollment audit", caption: "Auditoría" },
        { src: "/projects/pm-mates/04.png", alt: "PM Mates — Upcoming expirations", caption: "Próximas a vencer" },
        { src: "/projects/pm-mates/05.png", alt: "PM Mates — Commissions management", caption: "Comisiones" },
      ],
    },
  },
  {
    slug: "cambiaya",
    period: "2023 – present",
    stack: ["Java 17", "Spring Boot 3", "WebSocket (STOMP)", "NubeFact (SUNAT)", "AWS S3", "React Native", "Expo SDK 54"],
    highlight: true,
    link: { label: "cambiaya.com.pe", href: "https://cambiaya.com.pe" },
    en: {
      title: "CambiaYa — Currency-exchange fintech",
      tagline: "A live USD/PEN exchange used by real customers and field operators",
      description:
        "CambiaYa is a Peruvian digital casa de cambio. I built the backend engine (three operation modes, each with its own state machine), the real-time rate system over WebSocket, and both mobile apps — one for the operators who run trades from their phones and one for the customers, which is live on Google Play. Every calculation uses arbitrary-precision math because rounding a fraction of a sol on real money is not an option.",
      role: "Backend lead and mobile developer",
    },
    es: {
      title: "CambiaYa — Fintech de cambio de divisas",
      tagline: "Una casa de cambio USD/PEN en vivo, usada por clientes reales y operadores en campo",
      description:
        "CambiaYa es una casa de cambio digital peruana. Construí el motor del backend (tres modos de operación, cada uno con su máquina de estados), el sistema de tasas en tiempo real sobre WebSocket, y ambas apps móviles — una para los operadores que ejecutan trades desde su celular, y otra para los clientes, que está publicada en Google Play. Cada cálculo usa aritmética de precisión arbitraria porque redondear una fracción de sol sobre dinero real no es opción.",
      role: "Lead backend y desarrollador mobile",
    },
    showcase: {
      kind: "mobile",
      screens: [
        { src: "/projects/cambiaya/01.jpeg", alt: "CambiaYa — Exchange calculator", caption: "Calculator" },
        { src: "/projects/cambiaya/02.jpeg", alt: "CambiaYa — Operations dashboard with totals", caption: "Dashboard" },
        { src: "/projects/cambiaya/03.jpeg", alt: "CambiaYa — Operation detail", caption: "Operation detail" },
        { src: "/projects/cambiaya/04.jpeg", alt: "CambiaYa — My account", caption: "My account" },
      ],
    },
  },
  {
    slug: "esacc",
    period: "2021 – present",
    stack: ["Java 17", "Spring Boot 2.6", "JWT", "AWS S3", "OpenPDF", "Apache POI", "React 17", "ECharts"],
    en: {
      title: "ESACC — Petty-cash audit system",
      tagline: "How an organization with many branches keeps its petty cash honest",
      description:
        "ESACC walks petty-cash expenses through a five-stage audit flow (draft → sent → in review → change requested → transferred) and keeps each branch's data separate from the others — without an extra database hit, because the authorized branch IDs travel inside the JWT itself. Five role levels, S3-backed receipts, and PDF/Excel reports for the accountants.",
      role: "Full-stack developer",
    },
    es: {
      title: "ESACC — Sistema de auditoría de caja chica",
      tagline: "Cómo una organización con varias sedes mantiene su caja chica sana",
      description:
        "ESACC lleva los gastos de caja chica por un flujo de auditoría de cinco etapas (borrador → enviado → en revisión → cambio solicitado → trasladado) y mantiene la data de cada sede aislada del resto — sin consulta extra a la BD, porque los IDs de sede autorizados viajan dentro del mismo JWT. Cinco niveles de rol, comprobantes respaldados en S3, y reportes PDF/Excel para el área contable.",
      role: "Desarrollador full-stack",
    },
  },
  {
    slug: "nouvelle-soleil",
    period: "2022 – 2025",
    stack: ["React Native", "Expo / EAS", "PHP 8", "MySQL", "Docker", "Angular Ionic", "Node.js"],
    en: {
      title: "Nouvelle Soleil — Sales & delivery platform",
      tagline: "A mobile-first sales operation for a distribution business",
      description:
        "The sales team places orders from a React Native app, the back office runs purchasing and inventory in a PHP/MySQL ERP, and dispatch coordinates delivery routes in an Angular Ionic logistics app. Three surfaces, one operation — and I worked across all of them.",
      role: "Full-stack developer across mobile, back-office, and logistics",
    },
    es: {
      title: "Nouvelle Soleil — Plataforma de ventas y entregas",
      tagline: "Una operación de ventas mobile-first para un negocio de distribución",
      description:
        "El equipo de ventas toma pedidos desde una app en React Native, el back-office maneja compras e inventario en un ERP PHP/MySQL, y despacho coordina las rutas de entrega desde una app logística en Angular Ionic. Tres superficies, una sola operación — y trabajé en todas.",
      role: "Desarrollador full-stack entre mobile, back-office y logística",
    },
  },
  {
    slug: "reactive-microservices",
    period: "2020",
    stack: ["Java", "Spring WebFlux", "Reactor"],
    link: { label: "GitHub", href: "https://github.com/SunChilbd?tab=repositories&q=reactive" },
    en: {
      title: "Reactive microservices",
      tagline: "A weekend deep-dive into non-blocking Spring",
      description:
        "A small pair of services — a reservation server and its client — plus a couple of playgrounds for exploring Reactor and Spring WebFlux. Written years before I used reactive patterns in production; kept on the list because it's where I first understood backpressure.",
      role: "Solo developer · self-study",
    },
    es: {
      title: "Microservicios reactivos",
      tagline: "Una inmersión de fin de semana en Spring no bloqueante",
      description:
        "Un par de servicios chicos — un server de reservas y su cliente — más un par de playgrounds para explorar Reactor y Spring WebFlux. Escritos años antes de que usara patrones reactivos en producción; se quedan en la lista porque fue donde entendí por primera vez el backpressure.",
      role: "Desarrollador solo · autoestudio",
    },
  },
];

export const content = (project: Project, lang: Lang): ProjectContent => project[lang];
