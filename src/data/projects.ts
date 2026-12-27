export type Language = "en" | "ar";

export type ProjectCategory =
  | "automotive"
  | "fb_booking"
  | "fitness_clubs"
  | "ecommerce"
  | "entertainment";

export type ProjectStatus =
  | "live_production"
  | "in_development"
  | "interactive_demo";

export type DeviceType = "desktop" | "mobile";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  /** Unique slug used for React keys and modal state */
  id: string;
  /** Display name (English & Arabic) */
  title: LocalizedText;
  /** Category filter bucket */
  category: ProjectCategory;
  /** Badge status displayed on card and modal */
  status: ProjectStatus;
  /** Controls smart card & modal framing (full-bleed 16:9 vs phone mockup) */
  deviceType: DeviceType;
  /** Subtle brand hex used for ambient radial glow behind mobile frames */
  accentGlow: string;
  /** Path inside /public (e.g. "/projects/carz-wash.jpg") */
  image: string;
  /** Live URL or interactive demo URL */
  url: string;
  /** Concise 1-sentence business summary shown on the project card */
  summary: LocalizedText;
  /** 1-line problem statement shown inside the Quick Overview modal */
  problemSolved: LocalizedText;
  /** 3–4 plain-language business highlights */
  keyFeatures: {
    en: string[];
    ar: string[];
  };
  /** Optional note shown inside the modal when an admin/staff panel exists */
  demoAccess?: LocalizedText;
  /** Subtle fallback gradient classes when screenshot file is not yet added */
  fallbackGradient: string;
  /** Optional short domain/sector hint for the fallback card */
  sectorTag: LocalizedText;
}

export const CATEGORY_OPTIONS: Array<{
  id: "all" | ProjectCategory;
  label: LocalizedText;
}> = [
  { id: "all", label: { en: "All", ar: "الكل" } },
  { id: "automotive", label: { en: "Automotive", ar: "السيارات" } },
  {
    id: "fb_booking",
    label: { en: "F&B & Booking", ar: "المطاعم والحجوزات" },
  },
  {
    id: "fitness_clubs",
    label: { en: "Fitness & Clubs", ar: "الجيم والنوادي" },
  },
  { id: "ecommerce", label: { en: "E-Commerce", ar: "المتاجر الإلكترونية" } },
  { id: "entertainment", label: { en: "Entertainment", ar: "الترفيه" } },
];

export const STATUS_CONFIG: Record<
  ProjectStatus,
  {
    label: LocalizedText;
    badgeClass: string;
    dotClass: string;
  }
> = {
  live_production: {
    label: { en: "Live Production", ar: "يعمل فعلياً" },
    badgeClass:
      "bg-emerald-500/12 text-emerald-300 border border-emerald-500/25",
    dotClass: "bg-emerald-400",
  },
  in_development: {
    label: { en: "In Development", ar: "قيد التطوير" },
    badgeClass: "bg-amber-500/12 text-amber-300 border border-amber-500/25",
    dotClass: "bg-amber-400",
  },
  interactive_demo: {
    label: { en: "Interactive Demo", ar: "عرض تفاعلي" },
    badgeClass: "bg-sky-500/12 text-sky-300 border border-sky-500/25",
    dotClass: "bg-sky-400",
  },
};

/**
 * Easily update URLs, screenshot paths, statuses, or copy right here.
 * To show a real screenshot on a card, place the image inside /public/projects/
 * using the matching filename specified in `image` (e.g. carz-wash.jpg or joy-rental.webp).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "carz-wash",
    title: {
      en: "Carz Wash",
      ar: "كارز ووش",
    },
    category: "automotive",
    status: "live_production",
    deviceType: "mobile",
    accentGlow: "#EF4444",
    image: "/projects/carz-wash.jpg",
    url: "https://carz-mark-ad16.vercel.app/auth",
    sectorTag: {
      en: "Car Wash & Detailing Operations",
      ar: "إدارة مغاسل السيارات",
    },
    summary: {
      en: "All-in-one car wash operations system replacing paper tickets with live tracking, cafe POS, staff roles, and daily financial reports.",
      ar: "نظام متكامل لإدارة مغاسل السيارات يستبدل الدفاتر الورقية بمتابعة فورية للغسيل، ونقطة بيع للميني كافيه، وتقارير يومية تلقائية.",
    },
    problemSolved: {
      en: "Eliminated missed washes, unrecorded cafe sales, and hours of end-of-day cash reconciliation.",
      ar: "قضى على الأخطاء في تسجيل السيارات ومبيعات الكافيه، ووفّر ساعات من الجرد اليومي اليدوي.",
    },
    keyFeatures: {
      en: [
        "Multi-role dashboards for Owner, Sub-Owner, Wash Staff, and Mini-Cafe POS",
        "Live wash queue tracking from check-in to pickup with customer loyalty rewards",
        "Automated inventory management and staff payroll tracking",
        "One-click daily Excel and PDF financial reports",
      ],
      ar: [
        "لوحات تحكم بصلاحيات مختلفة للمالك، الشريك، فريق الغسيل، ونقطة بيع الكافيه",
        "تتبع مباشر لحالة كل سيارة من الاستلام حتى التسليم مع برنامج نقاط ولاء للعملاء",
        "إدارة المخزون وحساب رواتب وعمولات الموظفين بشكل منظم",
        "تقارير مالية يومية جاهزة للتصدير بصيغتي Excel و PDF",
      ],
    },
    demoAccess: {
      en: "This system includes a protected multi-role login portal. Message me on WhatsApp for a guided walkthrough with owner and staff test access.",
      ar: "يحتوي هذا النظام على بوابة دخول محمية بصلاحيات متعددة. تواصل معي عبر واتساب لعرض مباشر وتجربة حساب المالك والموظفين.",
    },
    fallbackGradient: "from-emerald-950 via-zinc-900 to-zinc-950",
  },
  {
    id: "joy-rental",
    title: {
      en: "Joy Rental Cars",
      ar: "جوي لتأجير السيارات",
    },
    category: "automotive",
    status: "live_production",
    deviceType: "desktop",
    accentGlow: "#EAB308",
    image: "/projects/joy-rental.webp",
    url: "https://joy-rental-cars.vercel.app",
    sectorTag: {
      en: "Event, Wedding & Tourism Fleet",
      ar: "تأجير سيارات المناسبات والسياحة",
    },
    summary: {
      en: "Luxury event, wedding, and tourism car rental website with interactive 3D vehicles, wrap previews, Egypt map, and instant booking alerts.",
      ar: "منصة لتأجير سيارات الأفراح والسياحة والمناسبات، تضم عرضاً ثلاثي الأبعاد للسيارات وخريطة مصر وتنبيهات حجز فورية.",
    },
    problemSolved: {
      en: "Stopped losing high-value wedding and tourist inquiries buried across slow WhatsApp and phone back-and-forth.",
      ar: "منع ضياع حجوزات الأفراح والسياحة المهمة التي كانت تتشتت بين المكالمات والرسائل المتكررة.",
    },
    keyFeatures: {
      en: [
        "Interactive 3D vehicle viewer so clients inspect cars clearly before booking",
        "Before-and-after car wrap comparison slider for wedding and event styling",
        "Explore Egypt destination map tailored for tourism bookings",
        "Full English/Arabic booking flow with instant Telegram alerts to the team",
      ],
      ar: [
        "عرض تفاعلي ثلاثي الأبعاد للسيارات لمعاينة التفاصيل قبل الحجز",
        "مقارنة تفاعلية قبل وبعد لتجهيز وتزيين السيارات للأفراح والمناسبات",
        "خريطة تفاعلية لوجهات مصر لتسهيل حجوزات الرحلات والسياحة",
        "حجز ثنائي اللغة (عربي/إنجليزي) مع إشعارات فورية لفريق العمل عبر تيليجرام",
      ],
    },
    fallbackGradient: "from-sky-950 via-zinc-900 to-zinc-950",
  },
  {
    id: "cio-trattoria",
    title: {
      en: "CIO x Trattoria",
      ar: "تشاو × تراتوريا",
    },
    category: "fb_booking",
    status: "interactive_demo",
    deviceType: "desktop",
    accentGlow: "#DC2626",
    image: "/projects/cio-trattoria.webp",
    url: "https://cio-trattoria.vercel.app",
    sectorTag: {
      en: "Restaurant Table Reservations",
      ar: "نظام حجز طاولات المطاعم",
    },
    summary: {
      en: "Smart restaurant table reservation platform controlling slot capacity, counter check-ins, automated alerts, and daily guest exports.",
      ar: "نظام ذكي لحجز طاولات المطاعم يضبط عدد المقاعد لكل فترة زمنية، ويسهّل استقبال الضيوف مع إشعارات وتقارير يومية.",
    },
    problemSolved: {
      en: "Ended double-booked peak hours and crowded entrance queues caused by manual notebook reservations.",
      ar: "أنهى مشكلة تداخل الحجوزات في أوقات الذروة والازدحام على الاستقبال بسبب الدفاتر اليدوية.",
    },
    keyFeatures: {
      en: [
        "Automated time-slot capacity limits to prevent overbooking during rush hours",
        "Fast open-counter check-in view for hosts at the door",
        "Instant confirmation and alert notifications via email (Resend) and Telegram",
        "Daily Excel guest list export plus a seasonal theme toggle for the admin",
      ],
      ar: [
        "تحديد تلقائي لسعة كل فترة زمنية لمنع تجاوز عدد الطاولات المتاحة",
        "شاشة استقبال سريعة لتسجيل حضور الضيوف عند الوصول بضغطة واحدة",
        "تنبيهات وتأكيدات فورية عبر البريد الإلكتروني وتيليجرام",
        "تصدير قائمة حجوزات اليوم إلى Excel مع ميزة تبديل الثيم الموسمي من لوحة التحكم",
      ],
    },
    demoAccess: {
      en: "Includes a dedicated admin panel for capacity rules, seasonal themes, and daily exports. Ask on WhatsApp for a quick live demo.",
      ar: "يتضمن لوحة إدارة لإعداد السعة اليومية، الثيمات الموسمية، وتصدير التقارير. تواصل معي على واتساب لتجربة اللوحة.",
    },
    fallbackGradient: "from-amber-950/70 via-zinc-900 to-zinc-950",
  },
  {
    id: "pepenero",
    title: {
      en: "Pepenero",
      ar: "بيبينيرو",
    },
    category: "fb_booking",
    status: "in_development",
    deviceType: "desktop",
    accentGlow: "#D4AF37",
    image: "/projects/pepenero.webp",
    url: "https://pepenero-weld.vercel.app",
    sectorTag: {
      en: "Multi-Branch Dining Reservations",
      ar: "حجوزات مطاعم متعددة الفروع",
    },
    summary: {
      en: "Multi-branch Italian restaurant welcome page and online booking system for Korba and Tagammoa, replacing manual phone reservations.",
      ar: "صفحة تعريفية ونظام حجز إلكتروني لفرعي الكوربة والتجمع لمطعم إيطالي، بدلاً من الاعتماد على الحجز الهاتفي اليدوي.",
    },
    problemSolved: {
      en: "Centralized booking requests for two busy branches so guests reserve in seconds without waiting on hold.",
      ar: "جمع حجوزات الفرعين في نظام واحد منظّم ليحجز العميل في ثوانٍ دون انتظار الرد على الهاتف.",
    },
    keyFeatures: {
      en: [
        "Clean restaurant welcome showcase with branch selection (Korba & Tagammoa)",
        "Fast mobile-friendly table reservation form replacing phone-only booking",
        "Real-time cloud backend powered by Firebase for instant updates",
        "Dedicated admin panel for branch managers to review and confirm tables",
      ],
      ar: [
        "واجهة أنيقة تعرض المطعم مع اختيار الفرع بسهولة (الكوربة والتجمع)",
        "نموذج حجز طاولات سريع ومناسب للهاتف بديلاً عن المكالمات المتكررة",
        "تحديث لحظي للبيانات والحجوزات عبر بنية سحابية سريعة ومستقرة",
        "لوحة تحكم مخصصة لمديري الفروع لمراجعة الطلبات وتأكيد الطاولات",
      ],
    },
    demoAccess: {
      en: "Currently in active development with a dedicated branch admin panel. Reach out on WhatsApp to preview the latest build.",
      ar: "المشروع قيد التطوير حالياً ويضم لوحة إدارة للفروع. تواصل معي عبر واتساب لمشاهدة أحدث نسخة.",
    },
    fallbackGradient: "from-orange-950/60 via-zinc-900 to-zinc-950",
  },
  {
    id: "fibers-club",
    title: {
      en: "Fibers Club",
      ar: "فايبرز كلوب",
    },
    category: "fitness_clubs",
    status: "interactive_demo",
    deviceType: "mobile",
    accentGlow: "#10B981",
    image: "/projects/fibers-club.jpg",
    url: "https://fibersgym.vercel.app",
    sectorTag: {
      en: "Smart Gym & Wellness PWA",
      ar: "تطبيق ويب للجيم والسبا",
    },
    summary: {
      en: "Mobile-first gym web app with live crowd tracking, rotating QR entry passes, 1-day guest passes, and sauna/steam/jacuzzi booking.",
      ar: "تطبيق ويب مخصص للهاتف للنادي الرياضي يعرض نسبة الإشغال اللحظية، وبطاقات دخول QR متجددة، وحجز الساونا والبخار والجاكوزي.",
    },
    problemSolved: {
      en: "Removed plastic card sharing, overcrowded floor surprises, and messy reception sign-ups for spa facilities.",
      ar: "منع مشاركة بطاقات العضوية، وأتاح للأعضاء معرفة ازدحام الصالة وحجز مرافق السبا دون فوضى الاستقبال.",
    },
    keyFeatures: {
      en: [
        "Live gym occupancy tracker with automatic 75-minute session expiry",
        "Anti-screenshot rotating 5-minute member QR turnstile passes",
        "Instant 1-day digital guest pass issuance for visitors",
        "Built-in booking schedule for sauna, steam, and jacuzzi rooms",
      ],
      ar: [
        "مؤشر مباشر لنسبة الزحام داخل الجيم مع إنهاء تلقائي للجلسة بعد 75 دقيقة",
        "رمز دخول QR يتجدد تلقائياً كل 5 دقائق لمنع مشاركة أو تصوير البطاقات",
        "إصدار تصاريح دخول رقمية للضيوف ليوم واحد بسهولة",
        "حجز منظم لمواعيد الساونا وغرف البخار والجاكوزي مباشرة من الهاتف",
      ],
    },
    fallbackGradient: "from-teal-950 via-zinc-900 to-zinc-950",
  },
  {
    id: "active-fitness",
    title: {
      en: "Active Fitness",
      ar: "أكتيف فيتنس",
    },
    category: "fitness_clubs",
    status: "interactive_demo",
    deviceType: "mobile",
    accentGlow: "#22C55E",
    image: "/projects/active-fitness.jpg",
    url: "https://gym-demo-taupe-five.vercel.app",
    sectorTag: {
      en: "Gym Access & Occupancy System",
      ar: "نظام الدخول وإشغال الصالات الرياضية",
    },
    summary: {
      en: "Streamlined fitness club portal with live branch occupancy monitoring, digital member & guest QR passes, and a front-desk scanner.",
      ar: "بوابة رقمية عملية للنادي الرياضي تعرض إشغال الفرع لحظياً، مع بطاقات QR للأعضاء والضيوف وماسح ضوئي لمكتب الاستقبال.",
    },
    problemSolved: {
      en: "Replaced slow manual check-in sheets with a 2-second QR scan that keeps reception staff focused on members.",
      ar: "استبدل كشوف الحضور الورقية البطيئة بمسح رمز QR في ثانيتين لتسهيل عمل موظفي الاستقبال.",
    },
    keyFeatures: {
      en: [
        "Real-time branch occupancy monitor visible to both staff and members",
        "Instant digital QR passes for active members and single-visit guests",
        "Built-in front-desk QR scanner working straight from a tablet or phone",
        "Simple, clutter-free interface designed for fast daily gym check-ins",
      ],
      ar: [
        "شاشة متابعة لحظية لعدد المتواجدين داخل الفرع للأعضاء والإدارة",
        "بطاقات QR رقمية فورية للأعضاء المشتركين والزوار الجدد",
        "ماسح QR مدمج يعمل مباشرة من هاتف أو جهاز لوحي في مكتب الاستقبال",
        "واجهة واضحة وبسيطة مصممة لتسريع الدخول اليومي دون تعقيد",
      ],
    },
    demoAccess: {
      en: "Includes a front-desk QR scanner mode alongside the member pass screen. Message me on WhatsApp for a quick test walkthrough.",
      ar: "يتضمن وضع ماسح الاستقبال بجانب شاشة بطاقة العضو. تواصل معي عبر واتساب لتجربة سريعة.",
    },
    fallbackGradient: "from-cyan-950 via-zinc-900 to-zinc-950",
  },
  {
    id: "yalla-cyber",
    title: {
      en: "Yalla Cyber",
      ar: "يلا سايبر",
    },
    category: "entertainment",
    status: "in_development",
    deviceType: "mobile",
    accentGlow: "#06B6D4",
    image: "/projects/yalla-cyber.jpg",
    url: "https://yallacyber.vercel.app",
    sectorTag: {
      en: "PlayStation Cafe & Gaming Lounge",
      ar: "حجز صالات البلايستيشن والألعاب",
    },
    summary: {
      en: "PlayStation cafe reservation platform featuring hybrid hourly and monthly pricing, per-venue loyalty rewards, and referral tracking.",
      ar: "منصة لحجز أجهزة وغرف البلايستيشن بأسعار مرنة بالساعة أو باقات شهرية، مع برنامج ولاء لكل فرع وتتبع الدعوات.",
    },
    problemSolved: {
      en: "Gives gaming lounges predictable bookings and repeat visits instead of empty off-peak screens and untracked promos.",
      ar: "تساعد صالات الألعاب على ضمان حجوزات ثابتة وعودة العملاء بدلاً من الأوقات الفارغة والعروض غير المحسوبة.",
    },
    keyFeatures: {
      en: [
        "Easy seat and room booking tailored for PlayStation cafes and lounges",
        "Hybrid pricing support covering both hourly sessions and monthly passes",
        "Venue-specific loyalty rewards to bring regular players back more often",
        "Built-in referral tracking so friends inviting friends earn real perks",
      ],
      ar: [
        "حجز سهل للأجهزة والغرف مصمم خصيصاً لصالات البلايستيشن",
        "دعم التسعير المرن سواء بالجلسات بالساعة أو بالاشتراكات الشهرية",
        "نقاط ولاء مخصصة لكل مكان لتحفيز اللاعبين على العودة باستمرار",
        "نظام تتبع دعوات الأصدقاء لمكافأة العملاء الذين يجلبون زواراً جدداً",
      ],
    },
    fallbackGradient: "from-blue-950 via-zinc-900 to-zinc-950",
  },
  {
    id: "nero-fragrances",
    title: {
      en: "Nero Fragrances",
      ar: "نيرو للعطور",
    },
    category: "ecommerce",
    status: "live_production",
    deviceType: "desktop",
    accentGlow: "#D6D3D1",
    image: "/projects/nero-fragrances.webp",
    url: "https://nerofragrances.vercel.app",
    sectorTag: {
      en: "Luxury Perfume Storefront",
      ar: "متجر عطور فاخرة إلكتروني",
    },
    summary: {
      en: "Craft perfume online store with rotating 3D bottles, fragrance note pyramids, smart filtering, persistent cart, and Telegram order alerts.",
      ar: "متجر عطور إلكتروني فاخر يضم عرضاً ثلاثي الأبعاد للزجاجات، وهرم النوتات العطرية، وسلة حفظ تلقائي، وإشعارات طلبات عبر تيليجرام.",
    },
    problemSolved: {
      en: "Helped shoppers confidently choose scents online without smelling in person, boosting completed orders directly.",
      ar: "ساعد العملاء على اختيار العطر المناسب بثقة عبر الإنترنت وزيادة نسبة إتمام الطلبات مباشرة.",
    },
    keyFeatures: {
      en: [
        "Interactive rotating 3D bottle previews and visual fragrance note pyramids",
        "Fast For Him / For Her filtering paired with a persistent shopping cart",
        "Built-in visitor analytics to track popular scents and shopper behavior",
        "Automated multi-partner Telegram alerts the moment an order is placed",
      ],
      ar: [
        "عرض تفاعلي ثلاثي الأبعاد لزجاجات العطور مع شرح بصري لهرم الروائح",
        "تصفية سريعة (رجالي / نسائي) مع سلة تسوق تحفظ اختيارات العميل تلقائياً",
        "إحصائيات مدمجة للزوار لمتابعة أكثر العطور مشاهدةً وطلباً",
        "تنبيهات طلبات فورية لجميع الشركاء عبر تيليجرام فور تأكيد أي طلب",
      ],
    },
    fallbackGradient: "from-stone-800 via-zinc-900 to-zinc-950",
  },
  {
    id: "baby-store",
    title: {
      en: "Little Bloom — Baby Clothing Store",
      ar: "ليتل بلوم — متجر ملابس الأطفال",
    },
    category: "ecommerce",
    status: "live_production",
    deviceType: "desktop",
    accentGlow: "#6B8E6B",
    image: "/projects/baby-store.webp",
    url: "https://babyclothingstore.vercel.app",
    sectorTag: {
      en: "Fast Local E-Commerce Store",
      ar: "متجر إلكتروني سريع للمبيعات المحلية",
    },
    summary: {
      en: "High-speed guest-checkout store supporting Cash on Delivery, InstaPay, and Vodafone Cash, with live stock and a hidden admin panel.",
      ar: "متجر إلكتروني سريع يتيح الطلب المباشر دون تسجيل حساب، مع دعم الدفع عند الاستلام وإنستاباي وفودافون كاش وإدارة المخزون.",
    },
    problemSolved: {
      en: "Removed checkout friction and tedious DM order-taking so busy parents finish buying in under a minute.",
      ar: "ألغى خطوات التسجيل المعقدة وتعب الرد اليدوي على الرسائل، ليُتمّ العميل طلبه في أقل من دقيقة.",
    },
    keyFeatures: {
      en: [
        "Frictionless guest checkout — no account signup required to place an order",
        "Tailored local payment options: Cash on Delivery, InstaPay & Vodafone Cash",
        "Real-time stock and inventory tracking to prevent selling out-of-stock sizes",
        "Password-protected hidden admin dashboard to manage products and orders",
      ],
      ar: [
        "شراء سريع مباشر كزائر دون الحاجة لإنشاء حساب أو كلمة مرور",
        "خيارات دفع محلية جاهزة: الدفع عند الاستلام، إنستاباي، وفودافون كاش",
        "تحديث تلقائي للمخزون والمقاسات لمنع طلب المنتجات غير المتوفرة",
        "لوحة تحكم مخفية ومحمية بكلمة مرور لإدارة المنتجات والطلبات بسهولة",
      ],
    },
    demoAccess: {
      en: "Includes a password-protected hidden admin dashboard for stock and order updates. Message me on WhatsApp for a guided preview.",
      ar: "يحتوي المتجر على لوحة إدارة مخفية ومحمية بكلمة مرور لمتابعة المخزون والطلبات. تواصل معي عبر واتساب لعرضها.",
    },
    fallbackGradient: "from-slate-800 via-zinc-900 to-zinc-950",
  },
];
