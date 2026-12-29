export type Locale = 'en' | 'ar'
export type Localized = Record<Locale, string>

export interface StoreLink {
  store: 'google' | 'apple'
  variant?: 'customer' | 'provider'
  url: string
}
export interface Project {
  name: string
  downloads: string
  gradient: string
  image: string
  icon: string
  description: Localized
  links: StoreLink[]
}
export interface Experience {
  role: Localized
  company: string
  period: Localized
  points: Record<Locale, string[]>
}
export interface SkillGroup {
  title: Localized
  icon: string
  items: Record<Locale, string[]>
}

export const contact = {
  name: 'Khalid Gamal',
  fullName: 'Khalid Gamal Mohamed Ali',
  email: 'khalidgamal7773@gmail.com',
  phone: '+201066191106',
  github: 'https://github.com/khalidgamal0',
  linkedin: 'https://www.linkedin.com/in/khalid-gamal-458631296/',
}

export const ui = {
  nav: [
    { id: 'about', label: { en: 'About', ar: 'نبذة' } },
    { id: 'projects', label: { en: 'Projects', ar: 'المشاريع' } },
    { id: 'experience', label: { en: 'Experience', ar: 'الخبرة' } },
    { id: 'skills', label: { en: 'Skills', ar: 'المهارات' } },
    { id: 'education', label: { en: 'Education', ar: 'التعليم' } },
    { id: 'contact', label: { en: 'Contact', ar: 'تواصل' } },
  ],
  contact: { en: 'Contact', ar: 'تواصل معي' },
  badge: { en: 'Open to relocation · Cairo, Egypt', ar: 'متاح للانتقال · القاهرة، مصر' },
  title: { en: 'Flutter Developer', ar: 'مطوّر Flutter' },
  profile: {
    en: 'Flutter Developer with 4+ years of experience, delivering 10+ production applications with 3,800+ combined downloads across the App Store and Google Play. Skilled in scalable cross-platform development, Clean Architecture, and real-time applications, from architecture to production deployment — with expertise in AI agent integration and workflow automation, and foundational PHP and Laravel knowledge.',
    ar: 'مطوّر Flutter بخبرة أكثر من ٤ سنوات، سلّمت أكثر من ١٠ تطبيقات إنتاجية تجاوز مجموع تحميلاتها ٣٬٨٠٠ تحميل على App Store وGoogle Play. أجيد تطوير التطبيقات متعددة المنصات القابلة للتوسع، والمعمارية النظيفة، والتطبيقات الفورية، من التصميم المعماري حتى النشر الإنتاجي — مع خبرة في دمج وكلاء الذكاء الاصطناعي وأتمتة سير العمل، ومعرفة أساسية بـ PHP وLaravel.',
  },
  viewProjects: { en: 'View Projects', ar: 'شاهد المشاريع' },
  stats: [
    { value: '4+', label: { en: 'Years experience', ar: 'سنوات خبرة' } },
    { value: '10+', label: { en: 'Production apps', ar: 'تطبيقات إنتاجية' } },
    { value: '3,800+', label: { en: 'Combined downloads', ar: 'إجمالي التحميلات' } },
  ],
  projectsKicker: { en: 'Latest Projects', ar: 'أحدث المشاريع' },
  projectsTitle: { en: 'Apps in production', ar: 'تطبيقات منشورة فعلياً' },
  downloads: { en: 'downloads', ar: 'تحميل' },
  customer: { en: 'Customer', ar: 'العميل' },
  provider: { en: 'Provider', ar: 'مقدّم الخدمة' },
  experienceKicker: { en: 'Experience', ar: 'الخبرة العملية' },
  experienceTitle: { en: 'Where I have worked', ar: 'أماكن عملت فيها' },
  skillsKicker: { en: 'Skills', ar: 'المهارات' },
  skillsTitle: { en: 'What I work with', ar: 'الأدوات والتقنيات التي أعمل بها' },
  educationKicker: { en: 'Education', ar: 'التعليم' },
  educationTitle: { en: 'Academic background', ar: 'الخلفية الأكاديمية' },
  degree: {
    en: 'Faculty of Computer and Information Science',
    ar: 'كلية الحاسبات والمعلومات',
  },
  university: { en: 'Mansoura University · 2020–2024', ar: 'جامعة المنصورة · ٢٠٢٠–٢٠٢٤' },
  grade: { en: 'Grade: Very Good', ar: 'التقدير: جيد جداً' },
  graduation: { en: 'Graduation Project: Excellent', ar: 'مشروع التخرج: امتياز' },
  contactKicker: { en: 'Contact', ar: 'تواصل' },
  contactTitle: { en: 'Let’s build your next app', ar: 'لنبنِ تطبيقك القادم معاً' },
  contactText: {
    en: 'Based in Cairo, Egypt, and open to relocation. Reach me by email or phone, or find me on GitHub and LinkedIn.',
    ar: 'أقيم في القاهرة، مصر، ومتاح للانتقال. تواصل معي بالبريد الإلكتروني أو الهاتف، أو تجدني على GitHub وLinkedIn.',
  },
  location: { en: 'Cairo, Egypt — open to relocation', ar: 'القاهرة، مصر — متاح للانتقال' },
  footer: {
    en: 'Khalid Gamal — Flutter Developer. Built with Nuxt, PrimeVue and Tailwind CSS.',
    ar: 'خالد جمال — مطوّر Flutter. بُني باستخدام Nuxt وPrimeVue وTailwind CSS.',
  },
  seoTitle: {
    en: 'Khalid Gamal — Flutter Developer',
    ar: 'خالد جمال — مطوّر Flutter',
  },
  seoDescription: {
    en: 'Portfolio of Khalid Gamal, Flutter Developer with 4+ years of experience and 10+ production apps on Google Play and the App Store.',
    ar: 'بورتفوليو خالد جمال، مطوّر Flutter بخبرة أكثر من ٤ سنوات وأكثر من ١٠ تطبيقات إنتاجية على Google Play وApp Store.',
  },
} as const

export const projects: Project[] = [
  {
    name: 'MY LOCATION', downloads: '500+', gradient: 'from-sky-600 to-cyan-400', image: '/projects/my-location.jpg', icon: '/projects/my-location-icon.jpg',
    description: {
      en: 'On-demand car wash platform with separate customer and provider apps: real-time tracking, automated order assignment, booking workflows, electronic payments, ratings and complaints.',
      ar: 'منصة غسيل سيارات عند الطلب بتطبيقين منفصلين للعميل ومقدّم الخدمة: تتبّع فوري، وإسناد تلقائي للطلبات، وسير عمل للحجز، ودفع إلكتروني، وتقييمات وشكاوى.',
    },
    links: [
      { store: 'google', variant: 'customer', url: 'https://play.google.com/store/apps/details?id=com.flutter.aait.mylocation.user' },
      { store: 'apple', variant: 'customer', url: 'https://apps.apple.com/eg/app/my-location-%D9%85%D8%BA%D8%B3%D9%84%D8%A9/id6755243451' },
      { store: 'google', variant: 'provider', url: 'https://play.google.com/store/apps/details?id=com.flutter.aait.mylocation.provider' },
      { store: 'apple', variant: 'provider', url: 'https://apps.apple.com/eg/app/my-location-provider/id6755350622' },
    ],
  },
  {
    name: 'D-Bikes', downloads: '1000+', gradient: 'from-violet-600 to-pink-500', image: '/projects/d-bikes.jpg', icon: '/projects/d-bikes-icon.jpg',
    description: {
      en: 'Auction-based marketplace for motorcycles, bicycles, boats, yachts and accessories, with product listings, bidding workflows, and buying and selling.',
      ar: 'سوق مزادات للدراجات النارية والهوائية والقوارب واليخوت والإكسسوارات، مع قوائم منتجات وسير عمل للمزايدة والبيع والشراء.',
    },
    links: [
      { store: 'google', url: 'https://play.google.com/store/apps/details?id=sa.aait.flutter.dbikes' },
      { store: 'apple', url: 'https://apps.apple.com/us/app/id1662258319' },
    ],
  },
  {
    name: 'Ejark App', downloads: '500+', gradient: 'from-emerald-600 to-teal-400', image: '/projects/ejark.jpg', icon: '/projects/ejark-icon.jpg',
    description: {
      en: 'Real estate marketplace for property sales and rentals in Saudi Arabia, with Google Maps integration, property discovery and electronic payments.',
      ar: 'سوق عقارات لبيع وتأجير العقارات في السعودية، مع دمج خرائط Google واكتشاف العقارات والدفع الإلكتروني.',
    },
    links: [
      { store: 'google', url: 'https://play.google.com/store/apps/details?id=com.ejarksa.leasing' },
      { store: 'apple', url: 'https://apps.apple.com/us/app/ejark-%D8%A7%D9%8A%D8%AC%D8%A7%D8%B1%D9%83/id6654921635' },
    ],
  },
  {
    name: 'Athathy', downloads: '1000+', gradient: 'from-amber-500 to-red-500', image: '/projects/athathy.jpg', icon: '/projects/athathy-icon.jpg',
    description: {
      en: 'Furniture marketplace with advertisement management, promoted listings, commission agreements and admin-defined promotional packages.',
      ar: 'سوق أثاث مع إدارة الإعلانات، والقوائم المروّجة، واتفاقيات العمولة، وباقات ترويجية يحددها المسؤول.',
    },
    links: [
      { store: 'google', url: 'https://play.google.com/store/apps/details?id=com.aait.flutter.athathy' },
      { store: 'apple', url: 'https://apps.apple.com/eg/app/%D8%A7%D8%AB%D8%A7%D8%AB%D9%8A/id6677037034' },
    ],
  },
  {
    name: 'Serva', downloads: '100+', gradient: 'from-indigo-600 to-sky-400', image: '/projects/serva.jpg', icon: '/projects/serva-icon.jpg',
    description: {
      en: 'Multi-service marketplace with separate customer and provider apps: location-based service discovery, provider profiles, reviews and in-app communication. Both apps passed 100+ downloads each.',
      ar: 'سوق خدمات متعدد بتطبيقين منفصلين للعميل ومقدّم الخدمة: اكتشاف الخدمات حسب الموقع، وملفات مقدّمي الخدمة، والتقييمات، والتواصل داخل التطبيق. تجاوز كل تطبيق ١٠٠ تحميل.',
    },
    links: [
      { store: 'google', variant: 'customer', url: 'https://play.google.com/store/apps/details?id=com.aait.serva.user' },
      { store: 'apple', variant: 'customer', url: 'https://apps.apple.com/us/app/id6746226848' },
      { store: 'google', variant: 'provider', url: 'https://play.google.com/store/apps/details?id=com.aait.serva.provider' },
      { store: 'apple', variant: 'provider', url: 'https://apps.apple.com/us/app/id6746226934' },
    ],
  },
  {
    name: 'Maison Care', downloads: '500+', gradient: 'from-rose-500 to-fuchsia-500', image: '/projects/maison-care.jpg', icon: '/projects/maison-care-icon.jpg',
    description: {
      en: 'Beauty and wellness platform with appointment scheduling, consultant selection, in-app communication, product browsing and promotional offers.',
      ar: 'منصة تجميل وعافية مع حجز المواعيد، واختيار الاستشاري، والتواصل داخل التطبيق، وتصفح المنتجات، والعروض الترويجية.',
    },
    links: [
      { store: 'google', url: 'https://play.google.com/store/apps/details?id=com.qutell.maison_care' },
      { store: 'apple', url: 'https://apps.apple.com/us/app/maison-care/id6741798062' },
    ],
  },
  {
    name: 'Anaam', downloads: '100+', gradient: 'from-lime-600 to-emerald-500', image: '/projects/anaam.jpg', icon: '/projects/anaam-icon.jpg',
    description: {
      en: 'Multilingual livestock marketplace with direct negotiations, transportation and veterinary service bookings, real-time notifications and user ratings.',
      ar: 'سوق مواشٍ متعدد اللغات مع تفاوض مباشر، وحجز خدمات النقل والبيطرة، وإشعارات فورية، وتقييمات المستخدمين.',
    },
    links: [
      { store: 'google', url: 'https://play.google.com/store/apps/details?id=com.ocoda.anam' },
      { store: 'apple', url: 'https://apps.apple.com/us/app/%D8%A3%D9%86%D8%B9%D8%A7%D9%85/id6544793737' },
    ],
  },
]

export const experience: Experience[] = [
  {
    role: { en: 'Flutter Developer', ar: 'مطوّر Flutter' },
    company: 'Awamer Alshabaka (AAIT)',
    period: { en: 'March 2025 – Present', ar: 'مارس ٢٠٢٥ – حتى الآن' },
    points: {
      en: [
        'Led key Flutter app modules from planning to production.',
        'Collaborated with design and backend teams to deliver complex features and improve performance.',
        'Improved legacy code using Clean Architecture principles.',
        'Integrated Firebase, Google Maps, REST APIs and payment gateways.',
      ],
      ar: [
        'قدت وحدات رئيسية في تطبيقات Flutter من التخطيط حتى الإنتاج.',
        'تعاونت مع فريقي التصميم والباك إند لتسليم مزايا معقدة وتحسين الأداء.',
        'حسّنت الكود القديم باستخدام مبادئ المعمارية النظيفة.',
        'دمجت Firebase وخرائط Google وREST APIs وبوابات الدفع.',
      ],
    },
  },
  {
    role: { en: 'Flutter Developer', ar: 'مطوّر Flutter' },
    company: 'Qutell Technology Agency',
    period: { en: 'April 2023 – March 2025', ar: 'أبريل ٢٠٢٣ – مارس ٢٠٢٥' },
    points: {
      en: [
        'Built and maintained cross-platform apps using Flutter and Dart.',
        'Developed responsive UI components and integrated RESTful APIs.',
        'Worked across the mobile development lifecycle with senior developers.',
        'Followed clean coding and architectural practices.',
      ],
      ar: [
        'بنيت وصُنت تطبيقات متعددة المنصات باستخدام Flutter وDart.',
        'طوّرت مكونات واجهة متجاوبة ودمجت RESTful APIs.',
        'عملت عبر دورة حياة تطوير الموبايل كاملة مع مطوّرين أقدم.',
        'اتبعت ممارسات الكود النظيف والمعمارية السليمة.',
      ],
    },
  },
  {
    role: { en: 'Freelance Flutter Developer', ar: 'مطوّر Flutter مستقل' },
    company: 'Freelance',
    period: { en: '2022 – March 2023', ar: '٢٠٢٢ – مارس ٢٠٢٣' },
    points: {
      en: [
        'Delivered Flutter apps from requirements to release.',
        'Shipped production apps to Google Play and the App Store.',
        'Worked directly with clients on scope, timelines and delivery.',
      ],
      ar: [
        'سلّمت تطبيقات Flutter من المتطلبات حتى الإطلاق.',
        'نشرت تطبيقات إنتاجية على Google Play وApp Store.',
        'عملت مباشرة مع العملاء على النطاق والجداول الزمنية والتسليم.',
      ],
    },
  },
]

const both = (items: string[]): Record<Locale, string[]> => ({ en: items, ar: items })

export const skills: SkillGroup[] = [
  {
    title: { en: 'Flutter & Dart', ar: 'Flutter وDart' }, icon: 'pi pi-mobile',
    items: {
      en: ['Cross-platform development', 'Responsive UI', 'Localization', 'Deep linking', 'Custom animations', 'Performance optimization', 'Caching', 'Lazy loading', 'Flavors'],
      ar: ['تطوير متعدد المنصات', 'واجهات متجاوبة', 'التعريب', 'الروابط العميقة', 'حركات مخصصة', 'تحسين الأداء', 'التخزين المؤقت', 'التحميل الكسول', 'Flavors'],
    },
  },
  {
    title: { en: 'Architecture', ar: 'المعمارية' }, icon: 'pi pi-sitemap',
    items: both(['BLoC', 'Cubit', 'Clean Architecture', 'MVC', 'MVVM', 'SOLID']),
  },
  {
    title: { en: 'Backend APIs', ar: 'واجهات الباك إند' }, icon: 'pi pi-server',
    items: both(['REST APIs', 'Firebase Authentication', 'Firestore', 'Firebase Storage', 'FCM']),
  },
  {
    title: { en: 'Real-Time Features', ar: 'المزايا الفورية' }, icon: 'pi pi-bolt',
    items: {
      en: ['SignalR', 'WebSockets', 'Pusher', 'Google Maps', 'Live tracking', 'In-app messaging'],
      ar: ['SignalR', 'WebSockets', 'Pusher', 'خرائط Google', 'التتبّع الفوري', 'المراسلة داخل التطبيق'],
    },
  },
  {
    title: { en: 'Backend (Basic)', ar: 'الباك إند (أساسيات)' }, icon: 'pi pi-code',
    items: both(['PHP', 'Laravel']),
  },
  {
    title: { en: 'AI & Automation', ar: 'الذكاء الاصطناعي والأتمتة' }, icon: 'pi pi-sparkles',
    items: {
      en: ['Agentic AI', 'LLM API integration', 'MCP', 'n8n', 'Prompt engineering', 'Workflow automation'],
      ar: ['وكلاء الذكاء الاصطناعي', 'دمج LLM APIs', 'MCP', 'n8n', 'هندسة البرومبت', 'أتمتة سير العمل'],
    },
  },
  {
    title: { en: 'AI Development', ar: 'التطوير بالذكاء الاصطناعي' }, icon: 'pi pi-microchip',
    items: {
      en: ['OpenAI Codex', 'Claude', 'Cursor', 'ChatGPT', 'Code generation', 'Debugging', 'Refactoring', 'Code review', 'API testing'],
      ar: ['OpenAI Codex', 'Claude', 'Cursor', 'ChatGPT', 'توليد الكود', 'تصحيح الأخطاء', 'إعادة الهيكلة', 'مراجعة الكود', 'اختبار APIs'],
    },
  },
  {
    title: { en: 'Payments', ar: 'المدفوعات' }, icon: 'pi pi-credit-card',
    items: both(['Stripe', 'PayPal', 'MyFatoorah']),
  },
  {
    title: { en: 'Testing', ar: 'الاختبار' }, icon: 'pi pi-check-circle',
    items: { en: ['Unit testing', 'Widget testing'], ar: ['اختبار الوحدات', 'اختبار الودجت'] },
  },
  {
    title: { en: 'CI/CD & Release', ar: 'النشر والإصدار' }, icon: 'pi pi-cloud-upload',
    items: both(['GitHub Actions', 'Codemagic', 'App Store Connect', 'Google Play Console']),
  },
  {
    title: { en: 'Local Storage', ar: 'التخزين المحلي' }, icon: 'pi pi-database',
    items: both(['SharedPreferences', 'SQLite']),
  },
  {
    title: { en: 'Tools', ar: 'الأدوات' }, icon: 'pi pi-wrench',
    items: both(['Git', 'GitHub', 'GitLab', 'Postman', 'Figma', 'Android Studio', 'VS Code']),
  },
  {
    title: { en: 'Languages', ar: 'اللغات' }, icon: 'pi pi-globe',
    items: { en: ['Arabic (Native)', 'English (Intermediate)'], ar: ['العربية (اللغة الأم)', 'الإنجليزية (متوسطة)'] },
  },
]
