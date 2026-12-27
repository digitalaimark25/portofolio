import type { LocalizedText } from "./projects";

export const CONTACT = {
  brandName: {
    en: "Mark Albert",
    ar: "مارك ألبرت",
  },
  brandSubtitle: {
    en: "Web Apps & Digital Systems",
    ar: "تطبيقات الويب والأنظمة الرقمية",
  },
  whatsappUrl: "https://wa.me/201271922710",
  whatsappDisplay: "+20 127 192 2710",
  email: "digitalaimark25@gmail.com",
  emailUrl: "mailto:digitalaimark25@gmail.com",
  githubUrl: "https://github.com/digitalaimark25",
  githubHandle: "github.com/digitalaimark25",
};

export const UI_COPY = {
  nav: {
    langToggle: {
      en: "عربي",
      ar: "EN",
    },
    langToggleAria: {
      en: "Switch language to Arabic",
      ar: "تغيير اللغة إلى الإنجليزية",
    },
    whatsappCta: {
      en: "WhatsApp Me",
      ar: "تواصل واتساب",
    },
    projectsLink: {
      en: "Projects",
      ar: "المشاريع",
    },
    processLink: {
      en: "How We Work",
      ar: "طريقة العمل",
    },
  },
  hero: {
    headline: {
      en: "Custom Web Apps, Booking Systems & Digital Operations for Local Businesses",
      ar: "تطبيقات ويب مخصصة، أنظمة حجز، وإدارة رقمية متكاملة لمشروعك",
    },
    subtitle: {
      en: "Turning manual bookings, paper tracking, and scattered orders into fast, automated web apps.",
      ar: "نحوّل الحجوزات اليدوية والدفاتر الورقية والطلبات المتفرقة إلى تطبيقات ويب سريعة ومنظّمة.",
    },
    primaryCta: {
      en: "Explore Live Projects",
      ar: "استكشف المشاريع الحية",
    },
    secondaryCta: {
      en: "Book a Demo on WhatsApp",
      ar: "احجز عرضاً عبر واتساب",
    },
    metrics: {
      totalLabel: { en: "Systems Built", ar: "أنظمة مُنفّذة" },
      liveLabel: { en: "Live in Production", ar: "مشاريع تعمل فعلياً" },
      sectorsLabel: { en: "Business Sectors", ar: "قطاعات أعمال" },
    },
  },
  showcase: {
    sectionTitle: {
      en: "Selected Systems & Live Demos",
      ar: "نماذج الأعمال والأنظمة الحية",
    },
    sectionSubtitle: {
      en: "Real web applications built for car washes, rental fleets, restaurants, gyms, and online stores.",
      ar: "تطبيقات حقيقية مصممة لمغاسل السيارات، شركات التأجير، المطاعم، النوادي الرياضية، والمتاجر الإلكترونية.",
    },
    quickOverviewBtn: {
      en: "Quick Overview",
      ar: "نظرة سريعة",
    },
    liveDemoBtn: {
      en: "Live Demo",
      ar: "معاينة حية",
    },
    mobileAppBadge: {
      en: "Mobile App / PWA",
      ar: "تطبيق موبايل / PWA",
    },
    emptyState: {
      en: "No projects found in this category yet.",
      ar: "لا توجد مشاريع في هذا القسم حالياً.",
    },
    showingCount: {
      en: (count: number) =>
        `Showing ${count} ${count === 1 ? "project" : "projects"}`,
      ar: (count: number) =>
        `عرض ${count} ${count === 1 ? "مشروع" : count === 2 ? "مشروعين" : "مشاريع"}`,
    },
  },
  modal: {
    closeLabel: {
      en: "Close overview",
      ar: "إغلاق النافذة",
    },
    problemSolvedHeading: {
      en: "Problem Solved",
      ar: "المشكلة التي يحلّها النظام",
    },
    keyFeaturesHeading: {
      en: "Key Business Features",
      ar: "أبرز المزايا العملية",
    },
    demoAccessHeading: {
      en: "Demo Access",
      ar: "تجربة لوحة التحكم",
    },
    openLiveDemoBtn: {
      en: "Open Live Demo",
      ar: "افتح المعاينة الحية",
    },
    closeBtn: {
      en: "Close",
      ar: "إغلاق",
    },
  },
  process: {
    sectionTitle: {
      en: "How We Work",
      ar: "كيف نعمل معك",
    },
    sectionSubtitle: {
      en: "A straightforward process designed around busy owners—no technical headaches.",
      ar: "خطوات واضحة وبسيطة تناسب أصحاب الأعمال، بدون أي تعقيدات تقنية.",
    },
    steps: [
      {
        number: "01",
        title: {
          en: "Discovery & Workflow Mapping",
          ar: "فهم العمل وتخطيط المسار",
        },
        description: {
          en: "We review how you currently take bookings, payments, or daily orders and map the simplest digital flow.",
          ar: "نراجع طريقتك الحالية في الحجز أو البيع أو المتابعة اليومية، ونرسم أسهل مسار رقمي يناسب فريقك.",
        },
      },
      {
        number: "02",
        title: {
          en: "Custom Build & Branding",
          ar: "التصميم والتطوير بهويتك",
        },
        description: {
          en: "Your system is tailored to your brand colors, pricing rules, staff roles, and English/Arabic customer flow.",
          ar: "نبني النظام بهوية مشروعك البصرية، وأسعارك، وصلاحيات موظفيك، وباللغتين العربية والإنجليزية عند الحاجة.",
        },
      },
      {
        number: "03",
        title: {
          en: "Launch & Staff Onboarding",
          ar: "الإطلاق وتدريب الفريق",
        },
        description: {
          en: "We deploy live on a fast URL and walk your staff through every screen so adoption feels effortless from day one.",
          ar: "نطلق النظام على رابط سريع وندرّب فريقك على كل شاشة ليكون الاستخدام سهلاً منذ اليوم الأول.",
        },
      },
      {
        number: "04",
        title: {
          en: "Ongoing Hosting & Monthly Support",
          ar: "الاستضافة والدعم الشهري المستمر",
        },
        description: {
          en: "Reliable uptime, quick updates, and direct WhatsApp support whenever you add services or open a new branch.",
          ar: "استضافة مستقرة، تحديثات سريعة، ودعم مباشر عبر واتساب كلما أضفت خدمات جديدة أو افتتحت فرعاً جديداً.",
        },
      },
    ] as Array<{
      number: string;
      title: LocalizedText;
      description: LocalizedText;
    }>,
  },
  contact: {
    bannerTitle: {
      en: "Want a custom system for your business?",
      ar: "هل تريد نظاماً مخصصاً لمشروعك؟",
    },
    bannerSubtitle: {
      en: "Send a quick message about your business and I will reply with ideas, timelines, and a relevant live demo.",
      ar: "أرسل رسالة سريعة عن نشاطك وسأرد عليك بالحل المناسب، والمدة المتوقعة، ورابط عرض مباشر مشابه.",
    },
    whatsappLabel: {
      en: "WhatsApp",
      ar: "واتساب",
    },
    emailLabel: {
      en: "Email",
      ar: "البريد الإلكتروني",
    },
    githubLabel: {
      en: "GitHub",
      ar: "جيت هب",
    },
    rights: {
      en: "All rights reserved.",
      ar: "جميع الحقوق محفوظة.",
    },
  },
};
