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
      title: "Desenvolvedor Front-end Júnior",
      subtitle:
        "Crio interfaces com React, Next.js e TypeScript. Sites e lojas virtuais para clientes reais desde 2022.",
      cta_primary: "Ver projetos",
      cta_secondary: "Sobre mim",
      card: {
        eyebrow: "// personal_card",
        location: "Local",
        location_value: "Rio · Remoto",
        languages: "Idiomas",
        languages_value: "PT · EN · ES",
        status: "Status",
        status_value: "Aberto a oportunidades",
        download_cv: "Baixar CV",
        cv_file: "/cv-yuri-loureiro-pt.pdf",
        schedule_call: "Agendar call",
      },
      badges: {
        experience: "4+ anos",
        experience_label: "dev web freelancer",
        bootcamp: "Dev Web",
        bootcamp_label: "TripleTen",
        design: "UX/UI",
        design_label: "certificação Coderhouse",
        languages: "PT · EN",
        languages_label: "nativo · intermediário",
      },
    },

    work: {
      eyebrow: "// featured work",
      title: "Projetos selecionados.",
      subtitle:
        "Projetos em Next.js, React, Node.js e Shopify, com foco em performance e experiência do usuário.",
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
        "Desenvolvedor front-end com formação em UX/UI Design, freelancer desde 2022 no Rio de Janeiro. Criei sites e lojas virtuais para clientes no Brasil e no exterior, com Next.js, React e Shopify, e concluí em 2026 o programa de Desenvolvimento Web da TripleTen (860 horas), com Node.js, Express e MongoDB.",
      paragraph_2:
        "Busco minha primeira vaga como desenvolvedor front-end júnior, remota ou híbrida no Rio.",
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
            "Primeiros sites sob medida para pequenos negócios e profissionais autônomos.",
          tag: "Freelance",
        },
        {
          year: "2022",
          title: "Certificação UX/UI Design",
          description:
            "Formação em design centrado no usuário pela Coderhouse.",
          tag: "Coderhouse",
        },
        {
          year: "2026",
          title: "Desenvolvimento Web",
          description:
            "Programa da TripleTen (860 horas), de janeiro a outubro: React, Node.js, Express e MongoDB.",
          tag: "TripleTen",
        },
        {
          year: "Dez 2026",
          title: "Buscando vaga júnior",
          description:
            "Em busca de uma vaga de Desenvolvedor Front-end Júnior.",
          tag: "Now",
          current: true,
        },
      ],
    },

    stack: {
      eyebrow: "// tech_stack",
      title: "Ferramentas do dia a dia.",
      subtitle:
        "Do front-end ao back-end e e-commerce, com foco em performance e manutenção simples.",
    },

    contact: {
      eyebrow: "// contact",
      title: "Vamos construir algo juntos.",
      subtitle:
        "Aberto a vagas de Desenvolvedor Front-end Júnior e projetos freelance. Geralmente respondo em até 24h.",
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
        "Aberto a vagas de Desenvolvedor Front-end Júnior e projetos freelance.",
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
      title: "Junior Front-end Developer",
      subtitle:
        "I build interfaces with React, Next.js and TypeScript. Websites and online stores for real clients since 2022.",
      cta_primary: "View projects",
      cta_secondary: "About me",
      card: {
        eyebrow: "// personal_card",
        location: "Location",
        location_value: "Rio · Remote",
        languages: "Languages",
        languages_value: "PT · EN · ES",
        status: "Status",
        status_value: "Open to opportunities",
        download_cv: "Download CV",
        cv_file: "/cv-yuri-loureiro-en.pdf",
        schedule_call: "Schedule a call",
      },
      badges: {
        experience: "4+ years",
        experience_label: "web dev freelancer",
        bootcamp: "Web Dev",
        bootcamp_label: "TripleTen",
        design: "UX/UI",
        design_label: "Coderhouse certificate",
        languages: "PT · EN",
        languages_label: "native · intermediate",
      },
    },

    work: {
      eyebrow: "// featured work",
      title: "Selected projects.",
      subtitle:
        "Projects built with Next.js, React, Node.js and Shopify, focused on performance and user experience.",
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
        "Front-end developer with a UX/UI Design background, freelancing since 2022 from Rio de Janeiro. I have built websites and online stores for clients in Brazil and abroad with Next.js, React and Shopify, and in 2026 I completed TripleTen's Web Development program (860 hours), covering Node.js, Express and MongoDB.",
      paragraph_2:
        "I'm looking for my first Junior Front-end Developer role, remote or hybrid in Rio.",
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
            "First custom websites for small businesses and independent professionals.",
          tag: "Freelance",
        },
        {
          year: "2022",
          title: "UX/UI Design certificate",
          description: "User-centered design training at Coderhouse.",
          tag: "Coderhouse",
        },
        {
          year: "2026",
          title: "Web Development",
          description:
            "TripleTen's 860-hour program, January to October: React, Node.js, Express and MongoDB.",
          tag: "TripleTen",
        },
        {
          year: "Dec 2026",
          title: "Looking for a junior role",
          description: "Looking for a Junior Front-end Developer position.",
          tag: "Now",
          current: true,
        },
      ],
    },

    stack: {
      eyebrow: "// tech_stack",
      title: "Daily-driver toolkit.",
      subtitle:
        "From front end to back end and e-commerce, focused on performance and maintainability.",
    },

    contact: {
      eyebrow: "// contact",
      title: "Let's build something together.",
      subtitle:
        "Open to Junior Front-end Developer roles and freelance projects. I usually reply within 24h.",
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
        "Open to Junior Front-end Developer roles and freelance projects.",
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
