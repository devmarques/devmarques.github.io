export const profile = {
  name: "Willian Marques",
  fullName: "Willian Marques da Silva",
  role: "Desenvolvedor Senior",
  location: "Adamantina/SP",
  phone: "(18) 99703-1540",
  whatsapp: "https://wa.me/5518997031540",
  email: "developer.marques@gmail.com",
  linkedin: "https://www.linkedin.com/in/willianmarques19",
  github: "https://github.com/devmarques",
  yearsExperience: "8+",
  headline: "Sistemas ERP e aplicações corporativas de alta complexidade.",
  summary:
    "Desenvolvedor Senior com mais de 8 anos de experiência em sistemas ERP e aplicações corporativas de alta complexidade. Experiência em desenvolvimento e manutenção de sistemas comerciais, financeiros e fiscais, integrações REST, modelagem SQL e arquitetura baseada em boas práticas e padrões de projeto.",
  summarySecondary:
    "Atuação com Firebird, SQL Server, Oracle, APIs REST, orientação a objetos, Clean Code, otimização de consultas SQL e evolução de sistemas legados. Perfil analítico, com foco em performance, estabilidade e escalabilidade.",
  about: [
    "Desenvolvedor Senior com mais de 8 anos de experiência em sistemas ERP e aplicações corporativas de alta complexidade. Experiência em desenvolvimento e manutenção de sistemas comerciais, financeiros e fiscais, integrações REST, modelagem SQL e arquitetura baseada em boas práticas e padrões de projeto.",
    "Atuação com Firebird, SQL Server, Oracle, APIs REST, orientação a objetos, Clean Code, otimização de consultas SQL e evolução de sistemas legados. Perfil analítico, com foco em performance, estabilidade e escalabilidade.",
  ],
  focusAreas: [
    "Sistemas comerciais",
    "Sistemas financeiros",
    "Sistemas fiscais",
    "Integrações REST",
    "Modelagem SQL",
    "Sistemas legados",
  ],
  traits: ["Perfil analítico", "Performance", "Estabilidade", "Escalabilidade"],
  formation: {
    course: "Tecnologia em Análise e Desenvolvimento de Sistemas",
    institution: "Uniasselvi",
    status: "Cursando",
  },
} as const;

export const skills = {
  languages: ["Delphi", "C#", "Java", "JavaScript", "Node.js", "Uniface"],
  databases: ["Firebird", "SQL Server", "MySQL/MariaDB", "Oracle"],
  practices: [
    "POO",
    "Clean Code",
    "SOLID",
    "MVC",
    "DAO",
    "MVP",
    "APIs REST",
    "Modelagem SQL",
    "Otimização de consultas SQL",
  ],
  tools: ["Git", "GitHub", "FireDAC", "Electron"],
} as const;

export const experience = [
  {
    company: "TICOOP BRASIL",
    role: "Analista e Desenvolvedor Uniface",
    period: "2024 — Atual",
    highlights: [
      "Atuação em projetos para a Coamo Agroindustrial Cooperativa.",
      "Manutenção e evolução de sistemas corporativos.",
      "Correções, melhorias e sustentação de sistemas críticos.",
    ],
  },
  {
    company: "Guarani Sistemas",
    role: "Desenvolvedor Delphi",
    period: "Jun/2022 — Dez/2023",
    highlights: [
      "Desenvolvimento e manutenção de aplicações ERP em Delphi.",
      "Implementação de melhorias em performance de consultas SQL.",
      "Atuação em integrações REST e regras de negócio.",
      "Correções e evolução de módulos fiscais e comerciais.",
    ],
  },
  {
    company: "Quantum Tecnologia",
    role: "Analista e Desenvolvedor Delphi",
    period: "Out/2016 — Out/2022",
    highlights: [
      "Desenvolvimento e manutenção de ERP comercial utilizando Delphi e MySQL.",
      "Atuação em regras fiscais e emissão de NFC-e/NF-e.",
    ],
  },
] as const;

export const projects = [
  {
    title: "ERP comercial e fiscal",
    description:
      "Desenvolvimento e manutenção de ERP comercial com regras fiscais e emissão de NFC-e/NF-e.",
    tags: ["Delphi", "MySQL", "Fiscal", "NFC-e/NF-e"],
    href: "https://www.linkedin.com/in/willianmarques19",
    kind: "Quantum Tecnologia",
  },
  {
    title: "Integrações REST e regras de negócio",
    description:
      "Integrações REST, regras de negócio e evolução de módulos fiscais e comerciais em ERP Delphi.",
    tags: ["REST", "Delphi", "SQL", "Fiscal"],
    href: "https://www.linkedin.com/in/willianmarques19",
    kind: "Guarani Sistemas",
  },
  {
    title: "Performance em consultas SQL",
    description:
      "Implementação de melhorias de performance em consultas SQL em aplicações ERP.",
    tags: ["SQL", "Performance", "ERP", "Delphi"],
    href: "https://www.linkedin.com/in/willianmarques19",
    kind: "Guarani Sistemas",
  },
  {
    title: "Sistemas corporativos — Coamo",
    description:
      "Manutenção, evolução e sustentação de sistemas críticos em projetos para a Coamo Agroindustrial Cooperativa.",
    tags: ["Uniface", "Corporativo", "Sustentação", "Coamo"],
    href: "https://www.linkedin.com/in/willianmarques19",
    kind: "TICOOP BRASIL",
  },
] as const;
