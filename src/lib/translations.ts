export type Language = "pt" | "en";

export const translations = {
  pt: {
    nav: {
      work: "Projetos",
      about: "Sobre",
      stack: "Stack",
      contact: "Contato",
      cta: "Vamos conversar",
      home: "Início",
    },

    topbar: {
      welcome: "// welcome to my world",
      link_info: "yuri.info",
      link_work: "work.done",
      link_connect: "connect.share",
      status: "Aberto a oportunidades",
      location: "Brasil",
      time_label: "Hora local:",
    },

    hero: {
      eyebrow: "// hero section",
      greeting: "Olá, sou Yuri",
      role: "Front-end Developer",
      role_secondary: "& UX/UI Designer",
      title: "Construindo experiências digitais com propósito.",
      subtitle:
        "Desenvolvedor front-end com background em UX/UI Design. Crio interfaces modernas, acessíveis e centradas no usuário usando React, Next.js e TypeScript.",
      cta_primary: "Ver projetos",
      cta_secondary: "Sobre mim",
      card: {
        eyebrow: "// personal_card",
        location: "Brasil",
        location_value: "Remoto · GMT-3",
        languages: "Idiomas",
        languages_value: "PT-BR · EN (B2)",
        status: "Status",
        status_value: "Aberto a oportunidades",
        download_cv: "Baixar CV",
        cv_file: "/cv-yuri-loureiro-pt.pdf",
        schedule_call: "Agendar call",
      },
      badges: {
        experience: "4+ anos",
        experience_label: "freelancer WordPress",
        projects: "30+",
        projects_label: "clientes atendidos",
        bootcamp: "Tripleten",
        bootcamp_label: "bootcamp em curso",
        design: "Coderhouse",
        design_label: "certificado UX/UI",
      },
    },

    work: {
      eyebrow: "// featured work",
      title: "Projetos selecionados.",
      subtitle:
        "Quatro projetos que mostram minha range — de WordPress avançado a Next.js full-stack, sempre com foco em performance e experiência do usuário.",
      view_project: "Ver projeto",
      view_live: "Ver site live",
      view_code: "Ver código",
      view_case: "Ver case study",
      back_to_work: "Voltar aos projetos",
      next_project: "Próximo projeto",
      challenge_label: "O Desafio",
      solution_label: "A Solução",
      stack_label: "Stack",
      year_label: "Ano",
      type_label: "Tipo",
      client_label: "Cliente",
      types: {
        institutional: "Site institucional",
        ecommerce: "E-commerce",
        landing: "Landing page",
        webapp: "App web",
      },
    },

    about: {
      eyebrow: "// about_me",
      title: "Construindo na web desde 2022.",
      paragraph_1:
        "Sou desenvolvedor front-end com formação em UX/UI Design. Há 4 anos construo experiências digitais como freelancer, entregando sites WordPress sob medida para mais de 30 clientes — do escopo ao deploy.",
      paragraph_2:
        "Atualmente estou em transição para desenvolvimento front-end moderno com React, Next.js e TypeScript, cursando o bootcamp da Tripleten (formatura em outubro de 2026). Procuro uma posição CLT/PJ onde possa unir minha experiência em design, autonomia de freelancer e novas habilidades em código.",
      beyond_label: "Fora do código",
      paragraph_3:
        "Vivo como nômade digital desde 2022 — apaixonado por viver em movimento, conhecer novas culturas e visões de mundo. Natureza, esportes e tecnologia são meus combustíveis diários.",
      download_cv: "Baixar CV",
      cv_file: "/cv-yuri-loureiro-pt.pdf",
    },

    journey: {
      eyebrow: "// my_journey",
      title: "Da curiosidade ao código.",
      subtitle:
        "Uma trajetória construída com autonomia, design e código — e muita curva de aprendizado pelo caminho.",
      items: [
        {
          year: "2022",
          title: "Início como freelancer",
          description:
            "Comecei a desenvolver sites WordPress sob medida para pequenos negócios e profissionais autônomos.",
          tag: "Freelance",
        },
        {
          year: "2022",
          title: "Certificado UX/UI Design",
          description:
            "Conclusão do curso de UX/UI Design pela Coderhouse, unindo design centrado no usuário ao desenvolvimento.",
          tag: "Coderhouse",
        },
        {
          year: "2025",
          title: "Bootcamp Web Development",
          description:
            "Início do bootcamp da Tripleten — React, Next.js, TypeScript e desenvolvimento front-end moderno.",
          tag: "Tripleten",
        },
        {
          year: "2026",
          title: "Em busca de novos desafios",
          description:
            "Formatura prevista para outubro. Buscando uma posição CLT/PJ como Front-end Developer.",
          tag: "Now",
          current: true,
        },
      ],
    },

    stack: {
      eyebrow: "// tech_stack",
      title: "Ferramentas do dia a dia.",
      subtitle:
        "Stack focada em performance, manutenibilidade e experiência do usuário — do front moderno ao WordPress avançado.",
    },

    contact: {
      eyebrow: "// contact",
      title: "Vamos construir algo juntos.",
      subtitle:
        "Aberto a oportunidades como Front-end Developer (CLT/PJ) e projetos freelance. Geralmente respondo em até 24h.",
      form: {
        name_label: "Nome",
        name_placeholder: "Seu nome",
        email_label: "Email",
        email_placeholder: "voce@email.com",
        subject_label: "Assunto",
        subject_placeholder: "Sobre o que você quer falar?",
        message_label: "Mensagem",
        message_placeholder:
          "Conte um pouco sobre seu projeto ou oportunidade…",
        submit: "Enviar mensagem",
        submitting: "Enviando…",
        success_title: "Mensagem enviada!",
        success_message:
          "Obrigado pelo contato. Retorno em até 24h, geralmente bem antes.",
        error_title: "Algo deu errado.",
        error_message:
          "Não consegui enviar agora. Tenta de novo em alguns segundos ou me chama em hello@loureiroyuri.com.",
        required: "Obrigatório",
      },
      info: {
        email_label: "Email",
        email_value: "hello@loureiroyuri.com",
        location_label: "Localização",
        location_value: "Brasil · GMT-3",
        availability_label: "Disponibilidade",
        availability_value: "Aberto a CLT/PJ e freelance",
      },
    },

    notFound: {
      title: "Essa rota não existe.",
      description:
        "A página que você procura não foi encontrada ou foi movida. Que tal voltar pra home ou dar uma olhada nos projetos?",
      cta_home: "Voltar ao início",
      cta_work: "Ver projetos",
    },

    footer: {
      cta_eyebrow: "// próximo passo",
      cta_title: "Vamos construir algo juntos.",
      cta_subtitle:
        "Aberto a oportunidades como Front-end Developer (CLT/PJ) e projetos freelance.",
      cta_button: "Iniciar conversa",
      email_label: "Email",
      location_label: "Localização",
      location_value: "Brasil — GMT-3",
      status_label: "Status",
      status_value: "Disponível",
      social_label: "Redes",
      rights: "Todos os direitos reservados.",
      built: "Construído com Next.js, Tailwind e muito café.",
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "About",
      stack: "Stack",
      contact: "Contact",
      cta: "Let's talk",
      home: "Home",
    },

    topbar: {
      welcome: "// welcome to my world",
      link_info: "yuri.info",
      link_work: "work.done",
      link_connect: "connect.share",
      status: "Open to new opportunities",
      location: "Brazil",
      time_label: "My time:",
    },

    hero: {
      eyebrow: "// hero section",
      greeting: "Hi, I'm Yuri",
      role: "Front-end Developer",
      role_secondary: "& UX/UI Designer",
      title: "Building digital experiences with purpose.",
      subtitle:
        "Front-end developer with a UX/UI Design background. I build modern, accessible and user-centered interfaces with React, Next.js and TypeScript.",
      cta_primary: "View projects",
      cta_secondary: "About me",
      card: {
        eyebrow: "// personal_card",
        location: "Location",
        location_value: "Remote · GMT-3",
        languages: "Languages",
        languages_value: "PT-BR · EN (B2)",
        status: "Status",
        status_value: "Open to opportunities",
        download_cv: "Download CV",
        cv_file: "/cv-yuri-loureiro-en.pdf",
        schedule_call: "Schedule a call",
      },
      badges: {
        experience: "4+ years",
        experience_label: "WordPress freelancer",
        projects: "30+",
        projects_label: "clients delivered",
        bootcamp: "Tripleten",
        bootcamp_label: "bootcamp in progress",
        design: "Coderhouse",
        design_label: "UX/UI certified",
      },
    },

    work: {
      eyebrow: "// featured work",
      title: "Selected projects.",
      subtitle:
        "Four projects that showcase my range — from advanced WordPress to full-stack Next.js, always focused on performance and user experience.",
      view_project: "View project",
      view_live: "View live site",
      view_code: "View code",
      view_case: "View case study",
      back_to_work: "Back to projects",
      next_project: "Next project",
      challenge_label: "The Challenge",
      solution_label: "The Solution",
      stack_label: "Stack",
      year_label: "Year",
      type_label: "Type",
      client_label: "Client",
      types: {
        institutional: "Institutional site",
        ecommerce: "E-commerce",
        landing: "Landing page",
        webapp: "Web app",
      },
    },

    about: {
      eyebrow: "// about_me",
      title: "Building for the web since 2022.",
      paragraph_1:
        "I'm a front-end developer with a background in UX/UI Design. For the past 4 years I've been building digital experiences as a freelancer, delivering custom WordPress sites to 30+ clients — from scope to deploy.",
      paragraph_2:
        "I'm now transitioning to modern front-end with React, Next.js and TypeScript, currently taking Tripleten's Web Development bootcamp (graduating October 2026). I'm looking for a full-time/contract role where I can combine design experience, freelance autonomy and new coding skills.",
      beyond_label: "Beyond code",
      paragraph_3:
        "I've been living as a digital nomad since 2022 — passionate about life in motion, new cultures and worldviews. Nature, sports and technology are my daily fuel.",
      download_cv: "Download CV",
      cv_file: "/cv-yuri-loureiro-en.pdf",
    },

    journey: {
      eyebrow: "// my_journey",
      title: "From curiosity to code.",
      subtitle:
        "A path built with autonomy, design and code — with plenty of learning curves along the way.",
      items: [
        {
          year: "2022",
          title: "Started as a freelancer",
          description:
            "Began developing custom WordPress sites for small businesses and independent professionals.",
          tag: "Freelance",
        },
        {
          year: "2022",
          title: "UX/UI Design Certificate",
          description:
            "Completed the UX/UI Design course at Coderhouse, bridging user-centered design with development.",
          tag: "Coderhouse",
        },
        {
          year: "2025",
          title: "Web Development Bootcamp",
          description:
            "Started Tripleten's bootcamp — React, Next.js, TypeScript and modern front-end development.",
          tag: "Tripleten",
        },
        {
          year: "2026",
          title: "Looking for the next chapter",
          description:
            "Graduating in October. Looking for a full-time/contract Front-end Developer role.",
          tag: "Now",
          current: true,
        },
      ],
    },

    stack: {
      eyebrow: "// tech_stack",
      title: "Daily-driver toolkit.",
      subtitle:
        "Stack focused on performance, maintainability and user experience — from modern front-end to advanced WordPress.",
    },

    contact: {
      eyebrow: "// contact",
      title: "Let's build something together.",
      subtitle:
        "Open to Front-end Developer roles (full-time/contract) and freelance projects. I usually reply within 24h.",
      form: {
        name_label: "Name",
        name_placeholder: "Your name",
        email_label: "Email",
        email_placeholder: "you@email.com",
        subject_label: "Subject",
        subject_placeholder: "What do you want to talk about?",
        message_label: "Message",
        message_placeholder: "Tell me a bit about your project or opportunity…",
        submit: "Send message",
        submitting: "Sending…",
        success_title: "Message sent!",
        success_message:
          "Thanks for reaching out. I'll get back to you within 24h, usually much sooner.",
        error_title: "Something went wrong.",
        error_message:
          "I couldn't send it right now. Please try again in a few seconds or reach me at hello@loureiroyuri.com.",
        required: "Required",
      },
      info: {
        email_label: "Email",
        email_value: "hello@loureiroyuri.com",
        location_label: "Location",
        location_value: "Brazil · GMT-3",
        availability_label: "Availability",
        availability_value: "Open to full-time/contract & freelance",
      },
    },

    notFound: {
      title: "This route doesn't exist.",
      description:
        "The page you're looking for wasn't found or has been moved. How about heading home or checking out my projects?",
      cta_home: "Back to home",
      cta_work: "View projects",
    },

    footer: {
      cta_eyebrow: "// next step",
      cta_title: "Let's build something together.",
      cta_subtitle:
        "Open to Front-end Developer roles (full-time/contract) and freelance projects.",
      cta_button: "Start a conversation",
      email_label: "Email",
      location_label: "Location",
      location_value: "Brazil — GMT-3",
      status_label: "Status",
      status_value: "Available",
      social_label: "Social",
      rights: "All rights reserved.",
      built: "Built with Next.js, Tailwind and lots of coffee.",
    },
  },
};

export type Translations = typeof translations.pt;
