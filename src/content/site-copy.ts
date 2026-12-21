import type { Locale, SitePage } from "@/lib/i18n/config";

type ServicePreview = {
  title: string;
  description: string;
};

type StatementPart = {
  text: string;
  modifier?: "indent" | "deep" | "accent";
};

type SiteCopy = {
  navigation: Record<SitePage, string>;
  header: {
    primaryLabel: string;
    desktopLabel: string;
    mobileLabel: string;
    open: string;
    close: string;
    closeText: string;
    menu: string;
    navigate: string;
    footer: string;
    switchLanguage: string;
    homeLabel: string;
    sections: {
      home: string;
      whoWeAre: string;
      companyOverview: string;
      purpose: string;
      philosophy: string;
      leadership: string;
      services: string;
      servicesOverview: string;
      clients: string;
      partners: string;
      markets: string;
      careers: string;
      contact: string;
    };
  };
  metadata: Record<SitePage, { title: string; description: string }>;
  hero: {
    eyebrow: string;
    introLines: [string, string];
    titleLines: [string, string];
    scroll: string;
    cta: string;
  };
  brandLoop: {
    meta: [string, string];
    disciplines: string;
    statement: string;
    ariaLabel: string;
  };
  about: {
    meta: [string, string];
    statement: StatementPart[];
    notes: [string, string, string];
    summary: string;
  };
  services: {
    meta: [string, string];
    title: string;
    items: ServicePreview[];
  };
  contact: {
    meta: [string, string];
    titleLines: [string, string];
    cta: string;
    generalEmail: string;
    executiveEmail: string;
    primaryPhone: string;
    secondaryPhone: string;
    office: string;
    website: string;
    directoryLabel: string;
  };
  footer: {
    description: string;
    invitation: string;
    invitationLink: string;
    navigate: string;
    contact: string;
    office: string;
    copyright: string;
    backToTop: string;
    homeLabel: string;
    navigationLabel: string;
  };
  scaffold: Record<Exclude<SitePage, "home" | "clients" | "partners" | "careers" | "digital" | "sectors" | "profile" | "media">, {
    eyebrow: string;
    title: string;
    description: string;
  }>;
};

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    navigation: {
      home: "Home",
      about: "About",
      sectors: "Sectors",
      profile: "Company Profile",
      media: "News & Media",
      clients: "Our Clients",
      partners: "Our Partners",
      services: "Services",
      digital: "Digital Solutions",
      markets: "Markets",
      careers: "Careers",
      contact: "Contact",
    },
    header: {
      primaryLabel: "Primary navigation",
      desktopLabel: "Desktop navigation",
      mobileLabel: "Mobile navigation",
      open: "Open navigation",
      close: "Close navigation",
      closeText: "Close",
      menu: "Menu",
      navigate: "Navigate",
      footer: "Business consulting · Strategic advisory",
      switchLanguage: "Switch to Arabic",
      homeLabel: "ERTKAZ GROUP — Home",
      sections: {
        home: "Home",
        whoWeAre: "Who We Are",
        companyOverview: "Company overview",
        purpose: "Mission, Vision & Values",
        philosophy: "Philosophy",
        leadership: "Leadership",
        services: "Our Services",
        servicesOverview: "Services overview",
        clients: "Our Clients",
        partners: "Our Partners",
        markets: "Markets",
        careers: "Careers",
        contact: "Contact Us",
      },
    },
    metadata: {
      home: {
        title: "ERTKAZ GROUP — Strategy Today. Impact Tomorrow.",
        description: "ERTKAZ GROUP is a business consulting and strategic advisory firm.",
      },
      about: { title: "About — ERTKAZ GROUP", description: "About ERTKAZ GROUP." },
      sectors: { title: "Sectors — ERTKAZ GROUP", description: "Explore ERTKAZ GROUP's economic sectors." },
      profile: { title: "Company Profile — ERTKAZ GROUP", description: "ERTKAZ GROUP company profile." },
      media: { title: "News & Media — ERTKAZ GROUP", description: "Browse the ERTKAZ GROUP photo albums and press coverage." },
      clients: { title: "Our Clients — ERTKAZ GROUP", description: "Explore a selection of ERTKAZ GROUP's clients and their official websites." },
      partners: { title: "Our Partners — ERTKAZ GROUP", description: "Organizations referenced by ERTKAZ GROUP, with links to their own websites." },
      services: { title: "Services — ERTKAZ GROUP", description: "Explore thirteen ERTKAZ GROUP advisory services." },
      digital: { title: "Digital Solutions — ERTKAZ GROUP", description: "Explore websites, enterprise systems and digital infrastructure solutions." },
      markets: { title: "Markets — ERTKAZ GROUP", description: "Explore ERTKAZ GROUP's regional perspective." },
      careers: { title: "Careers — ERTKAZ GROUP", description: "Submit a job application to ERTKAZ GROUP." },
      contact: { title: "Contact — ERTKAZ GROUP", description: "Contact ERTKAZ GROUP." },
    },
    hero: {
      eyebrow: "ERTKAZ GROUP / ADVISORY",
      introLines: ["Business consulting", "& strategic advisory"],
      titleLines: ["Strategy today.", "Impact tomorrow."],
      scroll: "Scroll to discover",
      cta: "Start a conversation",
    },
    brandLoop: {
      meta: ["ERTKAZ / In motion", "Corporate perspective"],
      disciplines: "Business · Strategy · Technology",
      statement: "One identity. Multiple dimensions.",
      ariaLabel: "Animated ERTKAZ identity",
    },
    about: {
      meta: ["About us", "Our perspective"],
      statement: [
        { text: "Practical strategies" },
        { text: "shaped around requirements.", modifier: "indent" },
        { text: "We help organizations", modifier: "deep" },
        { text: "navigate decisions," },
        { text: "development and expansion" },
        { text: "with thoughtful guidance.", modifier: "accent" },
      ],
      notes: ["", "", ""],
      summary: "We analyze requirements, define scope and develop considered responses that support meaningful decisions and opportunities.",
    },
    services: {
      meta: ["Our services", "Selected services"],
      title: "Our services",
      items: [
        { title: "Business & Management Consultancy", description: "Organizational analysis, strategic goals and relevant performance indicators." },
        { title: "Feasibility Study", description: "Project analysis spanning operational needs, finance and marketing strategy." },
        { title: "Strategy Formulation & Development", description: "Defining ambitions and objectives that support the organization’s direction." },
        { title: "Marketing Strategy", description: "A tailored direction informed by the business model and market analysis." },
        { title: "IT Consultancy", description: "Technology assessment in relation to key business goals and objectives." },
        { title: "Human Capital Development", description: "Principles, rules and guidance supporting human-resources processes." },
      ],
    },
    contact: {
      meta: ["Contact", "ERTKAZ GROUP"],
      titleLines: ["Start a", "conversation."],
      cta: "Send an enquiry",
      generalEmail: "General enquiries",
      executiveEmail: "Executive office",
      primaryPhone: "Primary phone",
      secondaryPhone: "Alternate phone",
      office: "Dubai office",
      website: "Website",
      directoryLabel: "Contact methods",
    },
    footer: {
      description: "Business consulting and strategic advisory.",
      invitation: "Have a business question worth exploring?",
      invitationLink: "Start a conversation",
      navigate: "Navigate",
      contact: "Contact",
      office: "Offices",
      copyright: "ERTKAZ GROUP",
      backToTop: "Back to top",
      homeLabel: "ERTKAZ GROUP — Back to home",
      navigationLabel: "Footer navigation",
    },
    scaffold: {
      about: { eyebrow: "Who we are", title: "About ERTKAZ", description: "Our positioning, mission, vision, values and sector perspective." },
      services: { eyebrow: "Advisory index", title: "Our Services", description: "Thirteen advisory services presented in a focused bilingual index." },
      markets: { eyebrow: "Regional perspective", title: "Our Markets", description: "Explore our markets across Africa, Asia, Europe and the Americas." },
      contact: { eyebrow: "Start a conversation", title: "Contact", description: "Speak with ERTKAZ GROUP about your requirements." },
    },
  },
  ar: {
    navigation: {
      home: "الرئيسية",
      about: "من نحن",
      sectors: "القطاعات",
      profile: "الملف التعريفي",
      media: "الأخبار والإعلام",
      clients: "عملاؤنا",
      partners: "شركاؤنا",
      services: "خدماتنا",
      digital: "الحلول الرقمية",
      markets: "أسواقنا",
      careers: "الوظائف",
      contact: "تواصل معنا",
    },
    header: {
      primaryLabel: "التنقل الرئيسي",
      desktopLabel: "التنقل على سطح المكتب",
      mobileLabel: "التنقل على الهاتف",
      open: "فتح قائمة التنقل",
      close: "إغلاق قائمة التنقل",
      closeText: "إغلاق",
      menu: "القائمة",
      navigate: "تصفّح",
      footer: "استشارات الأعمال · الاستشارات الاستراتيجية",
      switchLanguage: "Switch to English",
      homeLabel: "ERTKAZ GROUP — الصفحة الرئيسية",
      sections: {
        home: "الرئيسية",
        whoWeAre: "من نحن",
        companyOverview: "لمحة عن الشركة",
        purpose: "الرسالة والرؤية والقيم",
        philosophy: "الفلسفة",
        leadership: "القيادة",
        services: "خدماتنا",
        servicesOverview: "نظرة عامة على الخدمات",
        clients: "عملاؤنا",
        partners: "شركاؤنا",
        markets: "الأسواق",
        careers: "الوظائف",
        contact: "تواصل معنا",
      },
    },
    metadata: {
      home: { title: "ERTKAZ GROUP — استراتيجية اليوم. أثر الغد.", description: "مجموعة ERTKAZ للاستشارات الإدارية والاستراتيجية." },
      about: { title: "من نحن — ERTKAZ GROUP", description: "تعرف إلى مجموعة ERTKAZ." },
      sectors: { title: "القطاعات — ERTKAZ GROUP", description: "استكشف القطاعات الاقتصادية لمجموعة ERTKAZ." },
      profile: { title: "الملف التعريفي — ERTKAZ GROUP", description: "الملف التعريفي لمجموعة ERTKAZ." },
      media: { title: "الأخبار والإعلام — ERTKAZ GROUP", description: "تصفّح ألبومات الصور والتغطية الصحفية لمجموعة ERTKAZ." },
      clients: { title: "عملاؤنا — ERTKAZ GROUP", description: "تعرّف إلى نخبة من عملاء مجموعة ERTKAZ واستكشف مواقعهم الرسمية." },
      partners: { title: "شركاؤنا — ERTKAZ GROUP", description: "منظمات أشارت إليها مجموعة ERTKAZ، مع روابط إلى مواقعها الرسمية." },
      services: { title: "خدماتنا — ERTKAZ GROUP", description: "استكشف ثلاث عشرة خدمة استشارية لمجموعة ERTKAZ." },
      digital: { title: "الحلول الرقمية — ERTKAZ GROUP", description: "استكشف المواقع والأنظمة المؤسسية والبنية التحتية الرقمية." },
      markets: { title: "أسواقنا — ERTKAZ GROUP", description: "استكشف منظور مجموعة ERTKAZ الإقليمي." },
      careers: { title: "الوظائف — ERTKAZ GROUP", description: "قدّم طلب توظيف إلى مجموعة ERTKAZ." },
      contact: { title: "تواصل معنا — ERTKAZ GROUP", description: "تواصل مع مجموعة ERTKAZ." },
    },
    hero: {
      eyebrow: "مجموعة ERTKAZ / الاستشارات",
      introLines: ["استشارات الأعمال", "والاستشارات الاستراتيجية"],
      titleLines: ["استراتيجية اليوم.", "أثر الغد."],
      scroll: "مرّر للاستكشاف",
      cta: "ابدأ محادثة",
    },
    brandLoop: {
      meta: ["ERTKAZ / في حركة", "منظور مؤسسي"],
      disciplines: "الأعمال · الاستراتيجية · التكنولوجيا",
      statement: "هوية واحدة. أبعاد متعددة.",
      ariaLabel: "هوية ERTKAZ المتحركة",
    },
    about: {
      meta: ["من نحن", "رؤيتنا"],
      statement: [
        { text: "استراتيجيات عملية" },
        { text: "مصمّمة وفق المتطلبات.", modifier: "indent" },
        { text: "نساعد المؤسسات", modifier: "deep" },
        { text: "في اتخاذ القرارات،" },
        { text: "ومراحل التطوير والتوسع" },
        { text: "بتوجيه مدروس.", modifier: "accent" },
      ],
      notes: ["", "", ""],
      summary: "نحلل المتطلبات ونحدد النطاق ونطور استجابات مدروسة تدعم القرارات والفرص المهمة.",
    },
    services: {
      meta: ["خدماتنا", "خدمات مختارة"],
      title: "خدماتنا",
      items: [
        { title: "استشارات الأعمال والإدارة", description: "تحليل المؤسسة وأهدافها الاستراتيجية ومؤشرات الأداء ذات الصلة." },
        { title: "دراسة الجدوى", description: "تحليل المشروع عبر الاحتياجات التشغيلية والتمويل واستراتيجية التسويق." },
        { title: "صياغة الاستراتيجية وتطويرها", description: "تحديد الطموحات والأهداف التي تدعم توجه المؤسسة." },
        { title: "استراتيجية التسويق", description: "توجه مخصص يستند إلى نموذج الأعمال وتحليل السوق." },
        { title: "استشارات تكنولوجيا المعلومات", description: "تقييم البيئة التقنية وعلاقتها بأهداف الأعمال الرئيسية." },
        { title: "تنمية رأس المال البشري", description: "مبادئ وقواعد وإرشادات تدعم عمليات الموارد البشرية." },
      ],
    },
    contact: {
      meta: ["تواصل معنا", "ERTKAZ GROUP"],
      titleLines: ["لنبدأ", "محادثة."],
      cta: "أرسل استفسارك",
      generalEmail: "الاستفسارات العامة",
      executiveEmail: "المكتب التنفيذي",
      primaryPhone: "الهاتف الرئيسي",
      secondaryPhone: "الهاتف البديل",
      office: "مكتب دبي",
      website: "الموقع الإلكتروني",
      directoryLabel: "وسائل التواصل",
    },
    footer: {
      description: "استشارات الأعمال والاستشارات الاستراتيجية.",
      invitation: "هل لديك مسألة أعمال تستحق النقاش؟",
      invitationLink: "ابدأ محادثة",
      navigate: "تصفّح",
      contact: "تواصل",
      office: "المكاتب",
      copyright: "ERTKAZ GROUP",
      backToTop: "العودة إلى الأعلى",
      homeLabel: "ERTKAZ GROUP — العودة إلى الرئيسية",
      navigationLabel: "تنقل التذييل",
    },
    scaffold: {
      about: { eyebrow: "من نحن", title: "عن ERTKAZ", description: "تموضعنا ورسالتنا ورؤيتنا وقيمنا ومنظورنا القطاعي." },
      services: { eyebrow: "دليل الاستشارات", title: "خدماتنا", description: "ثلاث عشرة خدمة استشارية ضمن دليل مركز باللغتين." },
      markets: { eyebrow: "منظور إقليمي", title: "أسواقنا", description: "استكشف أسواقنا في أفريقيا وآسيا وأوروبا والأمريكيتين." },
      contact: { eyebrow: "ابدأ محادثة", title: "تواصل معنا", description: "تحدث مع مجموعة ERTKAZ حول متطلباتك." },
    },
  },
};
