export const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navContact: "Contact",

    heroTag: "Welcome",
    heroTitle: "Hi, I'm Gazin",
    heroDescription:
      "Roblox developer specializing in Lua scripting, game systems, and creating experiences players keep coming back to.",
    heroCta: "See my work",
    heroLearnMore: "Learn more",

    aboutTag: "About me",
    aboutTitle: "Who I am",
    aboutP1:
      "I build Roblox games with a focus on clean scripting, polished mechanics, and experiences that feel good to play.",
    aboutP2:
      "Over the years I've shipped projects across different genres and grown a lot from each one. I care about quality and keep pushing to get better.",
    aboutYears: "Years experience",
    aboutProjects: "Projects shipped",
    aboutClients: "Happy clients",

    projectsTag: "Portfolio",
    projectsTitle: "Projects I worked on",
    projectsDescription:
      "A collection of Roblox experiences I've helped build and develop.",
    projectsPlaying: "playing",

    contactTag: "Contact",
    contactTitle: "Let's work together",
    contactDescription:
      "Have a project in mind? Drop me a message and let's talk about what we can build.",
    contactEmail: "Email",
    contactDiscord: "Discord",
  },
  pt: {
    navHome: "Início",
    navAbout: "Sobre",
    navProjects: "Projetos",
    navContact: "Contato",

    heroTag: "Bem-vindo",
    heroTitle: "Olá, eu sou Gazin",
    heroDescription:
      "Desenvolvedor Roblox especializado em Lua, sistemas de jogo e experiências que fazem os jogadores voltarem.",
    heroCta: "Ver meu trabalho",
    heroLearnMore: "Saiba mais",

    aboutTag: "Sobre mim",
    aboutTitle: "Quem eu sou",
    aboutP1:
      "Crio jogos Roblox com foco em scripting limpo, mecânicas bem polidas e uma sensação de jogo que funciona de verdade.",
    aboutP2:
      "Ao longo dos anos lancei projetos de diferentes gêneros e aprendi muito com cada um. Prezo pela qualidade e estou sempre evoluindo.",
    aboutYears: "Anos de experiência",
    aboutProjects: "Projetos lançados",
    aboutClients: "Clientes satisfeitos",

    projectsTag: "Portfólio",
    projectsTitle: "Projetos que trabalhei",
    projectsDescription:
      "Uma coleção de experiências Roblox que ajudei a construir e desenvolver.",
    projectsPlaying: "jogando",

    contactTag: "Contato",
    contactTitle: "Vamos trabalhar juntos",
    contactDescription:
      "Tem um projeto em mente? Me manda uma mensagem e vemos o que podemos construir.",
    contactEmail: "Email",
    contactDiscord: "Discord",
  },
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof (typeof translations)["en"];
