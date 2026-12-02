import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "pt";

type Dict = (typeof translations)["en"];

export const translations = {
  en: {
    nav: { home: "Home", services: "Services", about: "About", faq: "FAQ", contact: "Contact", prices: "Prices" },
    hero: {
      title: "The West Climbing Center",
      subtitle: "The indoor climbing center of Portugal's west coast",
      ctaPrices: "View Prices",
      ctaVisit: "Visit Us",
    },
    giftVouchers: {
      eyebrow: "The West · Gift Vouchers",
      title: "More climbing. More memories.",
      subtitle: "The perfect gift for every climbing enthusiast. Choose one of our experiences or pick your own voucher value.",
      imageAlt: "The West Climbing Center gift voucher",
      ideasLabel: "A few gift ideas",
      ideas: [
        { title: "Indoor Class", price: "€35 / person", description: "Guided climbing session at our indoor gym. All gear included." },
        { title: "Outdoor Rock Session", price: "€49 / person", description: "A guided climbing experience on real rock. All gear included." },
        { title: "Monthly Pass", price: "€45 / month", description: "Unlimited climbing for one month. Climbing only (gear not included)." },
        { title: "Custom Value Voucher", price: "Your choice", description: "Choose any voucher value you wish." },
      ],
      ideasNote: "Just some inspiration to help you choose — ask us about other options or request a custom voucher.",
      availableLabel: "Available as:",
      digital: "Digital voucher",
      physical: "Physical voucher for pickup",
      cta: "Get your gift voucher",
    },
    services: {
      eyebrow: "What we offer",
      title: "Climb your way",
      subtitle: "From your first hold to your hardest project — we've built the space for it.",
      levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", caption: "Routes & classes for every level" },
      items: {
        indoor: { title: "Indoor Climbing", desc: "Boulder, rope routes, auto-belays and our MoonBoard — all under one roof." },
        classes: { title: "Classes", desc: "Beginner-friendly intros and ongoing coaching for experienced climbers." },
        outdoor: { title: "Outdoor Climbing", desc: "Guided sessions and outdoor classes on Portugal's west coast crags." },
        gym: { title: "Gym Area", desc: "Strength, hangboards, Moonboard and Campusboard — a dedicated training zone to level up." },
        gear: { title: "Gear Shop", desc: "A small in-house shop with shoes, harnesses, chalk, chalk bags, hangboards, ropes and other climbing essentials." },
        birthday: { title: "Birthday Parties", desc: "Unforgettable parties for kids and adults, fully supervised by our team." },
        rental: { title: "Rental Equipment", desc: "Shoes, harness and belay devices — everything you need to start today." },
        bar: { title: "Bar Area", desc: "Drinks and snacks — a relaxed spot to refuel between sessions." },
      },
    },
    pricingCta: {
      title: "Ready to Start Climbing?",
      text: "Discover memberships, day passes, rentals and class pricing.",
      btn: "View Prices",
    },
    gallery: { eyebrow: "Inside The West", title: "A space built for climbers" },
    about: {
      eyebrow: "About us",
      title: "About The West",
      subtitle: "Indoor climbing in the heart of Portugal's west coast — Peniche.",
      p1: "The West Climbing Center is an indoor climbing gym in Peniche. Climbing is more than a sport — it's a lifestyle.",
      p2: "From beginners to advanced climbers, our routes and boulders are designed for all levels and ages.",
      p3: "We focus on safety, community and progression. With modern equipment, certified systems and structured classes, we create a space where people can grow and challenge themselves.",
      p4: "Because climbing is not just about reaching the top — it's about the journey.",
      foundersTitle: "",
      foundersText: "Founded by climbers, Nuno Soares and Nuno Garcia, The West Climbing Center was created to grow the climbing community in Peniche and promote a lifestyle that combines climbing and surfing on Portugal's west coast.",
      founders: [
        { name: "Nuno Soares", role: "Co-founder" },
        { name: "Nuno Garcia", role: "Co-founder" },
      ],
      stats: [
        { value: "1500+", label: "Members" },
        { value: "12m", label: "Wall height" },
        { value: "200+", label: "Routes & boulders" },
        { value: "7", label: "Years climbing" },
      ],
    },

    faq: {
      eyebrow: "Good to know",
      title: "Frequently asked questions",
      items: [
        { q: "I've never climbed before. Can I come?", a: "Absolutely. The West welcomes complete beginners every day. Our team will guide you through a quick intro so you can start safely." },
        { q: "Do you rent climbing shoes?", a: "Yes — we rent shoes, harnesses and belay devices. Everything you need is available at reception." },
        { q: "How do memberships work?", a: "We offer day passes, multi-entry packs and monthly memberships. See full details in our pricing." },
        { q: "Do you offer classes?", a: "Yes. We run beginner courses, technique clinics and kids' classes throughout the week." },
        { q: "Is climbing safe?", a: "Safety is our top priority. All gear is industry-certified and our staff supervises the gym at all times." },
        { q: "Do you guide outdoor climbing?", a: "Yes — we run guided outdoor sessions on the west coast's best crags, for all levels." },
        { q: "Can I book a birthday party?", a: "Of course. We host parties for kids and adults — get in touch to plan your event." },
        { q: "What are the opening hours?", a: "Monday to Friday: 14:00–22:00. Saturday and Sunday: 14:00–20:30. Holidays: 14:00–20:30." }
      ],
    },
    contact: {
      eyebrow: "Find us",
      title: "Come climb with us",
      hours: "Opening hours",
      hoursWeek: "Mon – Fri: 14:00 – 22:00",
      hoursWeekend: "Sat – Sun: 14:00 – 20:30",
      hoursHolidays: "Holidays: 14:00 – 20:30",
      address: "Address",
      email: "Email",
      social: "Follow us",
      whatsapp: "WhatsApp us",
      call: "Call",
      phone: "Phone",
    },
    pricing: {
      title: "Pricing",
      subtitle: "Indoor, outdoor and rental equipment — straight from the gym.",
      close: "Close",
      footnote: "Prices may be subject to change. For up-to-date pricing, contact us directly.",
      tabs: { indoor: "Indoor", outdoor: "Outdoor", rentals: "Rentals" },
      birthday: { title: "Birthday Parties", text: "Pricing on request — contact us to plan your event." },
      indoor: [
        {
          name: "Day Pass",
          rows: [
            ["Adult", "€11"],
            ["Student", "€9.90"],
            ["Child", "€8.90"],
            ["Pack 10 + 1", "€89.90"],
          ],
        },
        {
          name: "Monthly Membership",
          rows: [
            ["Adult", "€45"],
            ["Student", "€39.90"],
            ["Child", "€35.90"],
            ["Family (3 persons or more)", "€35.90 / person"],
          ],
        },
        {
          name: "Lessons",
          rows: [
            ["1 Person (1 hour)", "€35"],
            ["2 People (1 hour)", "€30 / person"],
            ["3 People (1 hour)", "€25 / person"],
            ["4 People (2 hours)", "€20 / person"],
          ],
        },
      ],
      outdoor: [
        {
          name: "Outdoor Climbing with Guide",
          rows: [
            ["1 Person with gear included", "€49"],
            ["1 Person without gear", "€45"],
            ["1 Person with membership or without gear included", "€45"],
            ["More than 4 people with gear included", "€40 / person"],
          ],
        },
      ],
      rentals: [
        {
          name: "Indoor Rental Equipment",
          rows: [
            ["Climbing Shoes", "€4"],
            ["Harness", "€4"],
            ["Rope", "€4"],
            ["Belay Device (Gri-Gri)", "€3"],
            ["Chalk Bag", "€2"],
          ],
        },
        {
          name: "Outdoor Rental Equipment",
          note: "Cash deposit required for each item — refunded on gear return.",
          rows: [
            ["Climbing Shoes", "€12", "€50 deposit"],
            ["Harness", "€8", "€25 deposit"],
            ["Rope", "€15", "€90 deposit"],
            ["Belay Device (Gri-Gri)", "€10", "€50 deposit"],
            ["Helmet", "€6", "€20 deposit"],
            ["6 / 12 Quickdraws", "€18 / €28", "€70 / €100 deposit"],
            ["Lock Carabiner", "€4", "€20 deposit"],
            ["All Gear (complete set)", "€73 / €82", "€300 deposit"],
          ],
        },
      ],
    },

    footer: { credit: "Design & Programming by Marita.R", rights: "All rights reserved." },
  },
  pt: {
    nav: { home: "Início", services: "Serviços", about: "Sobre", faq: "FAQ", contact: "Contacto", prices: "Preços" },
    hero: {
      title: "The West Climbing Center",
      subtitle: "O centro de escalada indoor da zona oeste!",
      ctaPrices: "Ver Preços",
      ctaVisit: "Visita-nos",
    },
    giftVouchers: {
      eyebrow: "The West · Vouchers de Oferta",
      title: "Mais escalada. Mais memórias.",
      subtitle: "O presente perfeito para todos os entusiastas da escalada. Escolhe uma das nossas experiências ou define o valor do teu voucher.",
      imageAlt: "Voucher de oferta do The West Climbing Center",
      ideasLabel: "Algumas ideias de presente",
      ideas: [
        { title: "Aula Indoor", price: "€35 / pessoa", description: "Sessão guiada de escalada no nosso ginásio indoor. Todo o equipamento incluído." },
        { title: "Sessão em Rocha Outdoor", price: "€49 / pessoa", description: "Uma experiência guiada de escalada em rocha. Todo o equipamento incluído." },
        { title: "Mensalidade", price: "€45 / mês", description: "Escalada ilimitada durante um mês. Apenas escalada (equipamento não incluído)." },
        { title: "Voucher de Valor Personalizado", price: "À tua escolha", description: "Escolhe qualquer valor para o voucher." },
      ],
      ideasNote: "Estas são apenas algumas ideias para te ajudar a escolher — pergunta-nos sobre outras opções ou pede um voucher personalizado.",
      availableLabel: "Disponível como:",
      digital: "Voucher digital",
      physical: "Voucher físico para levantamento",
      cta: "Pede o teu voucher de oferta",
    },
    services: {
      eyebrow: "O que oferecemos",
      title: "Escala à tua maneira",
      subtitle: "Do primeiro agarro ao teu projecto mais difícil — temos o espaço certo.",
      levels: { beginner: "Iniciante", intermediate: "Intermédio", advanced: "Avançado", caption: "Vias e aulas para todos os níveis" },
      items: {
        indoor: { title: "Escalada Indoor", desc: "Boulder, vias de corda, auto-belays e o nosso MoonBoard — tudo no mesmo espaço." },
        classes: { title: "Aulas", desc: "Aulas para iniciantes e treino contínuo para escaladores experientes." },
        outdoor: { title: "Escalada Outdoor", desc: "Sessões guiadas e aulas outdoor nas falésias da zona oeste." },
        gym: { title: "Zona de Ginásio", desc: "Força, hangboards, Moonboard e Campusboard — zona de treino dedicada para evoluíres." },
        gear: { title: "Loja de Material", desc: "Uma pequena loja no espaço com sapatilhas, arneses, magnésio, sacos de magnésio, hangboards, cordas e outros essenciais de escalada." },
        birthday: { title: "Festas de Aniversário", desc: "Festas inesquecíveis para crianças e adultos, sempre supervisionadas." },
        rental: { title: "Aluguer de Material", desc: "Sapatos, arnês e descensores — tudo o que precisas para começar hoje." },
        bar: { title: "Zona de Bar", desc: "Bebidas e snacks — um espaço descontraído para recuperar energias." },
      },
    },
    pricingCta: {
      title: "Pronto para começar a escalar?",
      text: "Descobre preços de entradas, mensalidades, alugueres e aulas.",
      btn: "Ver Preços",
    },
    gallery: { eyebrow: "Por dentro do The West", title: "Um espaço feito para escaladores" },
    about: {
      eyebrow: "Sobre nós",
      title: "Sobre o The West",
      subtitle: "Escalada indoor no coração da costa oeste de Portugal — Peniche.",
      p1: "O The West Climbing Center é um ginásio de escalada indoor em Peniche. Escalar é mais do que um desporto — é um estilo de vida.",
      p2: "Do iniciante ao escalador avançado, as nossas vias e boulders são pensados para todos os níveis e idades.",
      p3: "Focamo-nos em segurança, comunidade e progressão. Com equipamento moderno, sistemas certificados e aulas estruturadas, criamos um espaço onde as pessoas crescem e se desafiam.",
      p4: "Porque escalar não é só chegar ao topo — é o percurso.",
      foundersTitle: "",
      foundersText: "Fundado por escaladores, Nuno Soares e Nuno Garcia, o The West Climbing Center foi criado para fazer crescer a comunidade de escalada em Peniche e promover um estilo de vida que combina escalada e surf na costa oeste de Portugal.",
      founders: [
        { name: "Nuno Soares", role: "Co-fundador" },
        { name: "Nuno Garcia", role: "Co-fundador" },
      ],
      stats: [
        { value: "1500+", label: "Membros" },
        { value: "12m", label: "Altura da parede" },
        { value: "200+", label: "Vias e boulders" },
        { value: "7", label: "Anos a escalar" },
      ],
    },
    faq: {
      eyebrow: "Bom saber",
      title: "Perguntas frequentes",
      items: [
        { q: "Nunca escalei. Posso ir?", a: "Claro. O The West recebe iniciantes todos os dias. A nossa equipa faz uma introdução rápida para começares em segurança." },
        { q: "Alugam sapatos de escalada?", a: "Sim — alugamos sapatos, arneses e descensores. Tudo o que precisas está disponível na recepção." },
        { q: "Como funcionam as mensalidades?", a: "Temos entradas diárias, packs de várias entradas e mensalidades. Vê todos os detalhes nos nossos preços." },
        { q: "Têm aulas?", a: "Sim. Temos cursos para iniciantes, clínicas de técnica e aulas para crianças durante a semana." },
        { q: "A escalada é segura?", a: "A segurança é a nossa prioridade. Todo o material é certificado e a nossa equipa supervisiona o ginásio sempre." },
        { q: "Guiam escalada outdoor?", a: "Sim — fazemos sessões guiadas nas melhores falésias da zona oeste, para todos os níveis." },
        { q: "Posso marcar uma festa de aniversário?", a: "Claro. Fazemos festas para crianças e adultos — contacta-nos para planear o teu evento." },
        { q: "Qual o horário?", a: "Segunda a Sexta: 14:00–22:00. Sábado e Domingo: 14:00–20:30. Feriados: 14:00–20:30." },
      ],
    },
    contact: {
      eyebrow: "Encontra-nos",
      title: "Vem escalar connosco",
      hours: "Horário",
      hoursWeek: "Seg – Sex: 14:00 – 22:00",
      hoursWeekend: "Sáb – Dom: 14:00 – 20:30",
      hoursHolidays: "Feriados: 14:00 – 20:30",
      address: "Morada",
      email: "Email",
      social: "Segue-nos",
      whatsapp: "Envia WhatsApp",
      call: "Ligar",
      phone: "Telefone",
    },
    pricing: {
      title: "Preços",
      subtitle: "Indoor, outdoor e aluguer de material — directamente do ginásio.",
      close: "Fechar",
      footnote: "Preços sujeitos a alteração. Para preços actualizados, contacta-nos directamente.",
      tabs: { indoor: "Indoor", outdoor: "Outdoor", rentals: "Aluguer" },
      birthday: { title: "Festas de Aniversário", text: "Preço sob consulta — contacta-nos para planear o teu evento." },
      indoor: [
        {
          name: "Entrada Diária",
          rows: [
            ["Adulto", "€11"],
            ["Estudante", "€9,90"],
            ["Infantil", "€8,90"],
            ["Pack 10 + 1", "€89,90"],
          ],
        },
        {
          name: "Mensalidade",
          rows: [
            ["Adulto", "€45"],
            ["Estudante", "€39,90"],
            ["Infantil", "€35,90"],
            ["Família (3 elementos ou mais)", "€35,90 / pax"],
          ],
        },
        {
          name: "Aulas",
          rows: [
            ["1 Pessoa (1 hora)", "€35"],
            ["2 Pessoas (1 hora)", "€30 / pax"],
            ["3 Pessoas (1 hora)", "€25 / pax"],
            ["4 Pessoas (2 horas)", "€20 / pax"],
          ],
        },
      ],
      outdoor: [
        {
          name: "Escalada em Rocha com Guia",
          rows: [
            ["1 Pessoa com material incluído", "€49"],
            ["1 Pessoa sem material", "€45"],
            ["1 Pessoa com mensalidade ou sem material incluído", "€45"],
            ["Mais de 4 pessoas com material incluído", "€40 / pax"],
          ],
        },
      ],
      rentals: [
        {
          name: "Aluguer de Material Indoor",
          rows: [
            ["Pés de Gato", "€4"],
            ["Arnês", "€4"],
            ["Corda", "€4"],
            ["Aparelho de Segurança Gri-Gri", "€3"],
            ["Bolsa de Magnésio", "€2"],
          ],
        },
        {
          name: "Aluguer de Material Outdoor",
          note: "Caução em dinheiro exigida por cada peça — devolvida na entrega do material.",
          rows: [
            ["Pés de Gato", "€12", "Caução €50"],
            ["Arnês", "€8", "Caução €25"],
            ["Corda", "€15", "Caução €90"],
            ["Aparelho de Segurança Gri-Gri", "€10", "Caução €50"],
            ["Capacete", "€6", "Caução €20"],
            ["6 / 12 Express", "€18 / €28", "Caução €70 / €100"],
            ["Mosquetão com Rosca de Segurança", "€4", "Caução €20"],
            ["Material Completo", "€73 / €82", "Caução €300"],
          ],
        },
      ],
    },

    footer: { credit: "Design & Programação por Marita.R", rights: "Todos os direitos reservados." },
  },
};

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
}

const I18nContext = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (stored === "en" || stored === "pt") setLangState(stored);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
    if (typeof document !== "undefined") document.documentElement.lang = l;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
