export type Locale = "en" | "km";

export type ProjectAccent = "blue" | "emerald" | "orange" | "slate";

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  image: string;
  year: string;
  accent: ProjectAccent;
  mockupType:
    | "khqr-ecommerce"
    | "pos-erp"
    | "booking-app"
    | "design-system"
    | "api-backend"
    | "clothing-shop";
  tags: string[];
  badges: string[];
  liveUrl: string;
  repoUrl: string;
  en: {
    category: string;
    title: string;
    summary: string;
    client: string;
    role: string;
    duration: string;
    challenge: string;
    solution: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
  };
  km: {
    category: string;
    title: string;
    summary: string;
    client: string;
    role: string;
    duration: string;
    challenge: string;
    solution: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
  };
}

export interface StackGroup {
  id: "backend" | "frontend" | "databases" | "deploy";
  accent: "blue" | "emerald" | "orange" | "slate";
  enLabel: string;
  kmLabel: string;
  items: string[];
  enHighlights: [string, string];
  kmHighlights: [string, string];
}

export interface ServiceItem {
  id: string;
  icon: "globe" | "shopping-bag" | "server";
  pills: string[];
  en: {
    title: string;
    description: string;
  };
  km: {
    title: string;
    description: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  current?: boolean;
  en: {
    role: string;
    company: string;
    location: string;
    summary: string;
    highlights: string[];
  };
  km: {
    role: string;
    company: string;
    location: string;
    summary: string;
    highlights: string[];
  };
}

export interface EducationItem {
  id: string;
  period: string;
  current?: boolean;
  en: {
    degree: string;
    institution: string;
    description: string;
  };
  km: {
    degree: string;
    institution: string;
    description: string;
  };
}

export interface ProcessStep {
  step: string;
  icon: "compass" | "code" | "rocket";
  en: {
    title: string;
    subtitle: string;
    description: string;
  };
  km: {
    title: string;
    subtitle: string;
    description: string;
  };
}

export const PROFILE = {
  fullName: "Suy Piseth",
  khmerName: "ស៊ុយ ពិសិដ្ឋ",
  brand: "piseth.dev",
  role: "Full-Stack Web Developer",
  email: "suyp8944@gmail.com",
  telegramUsername: "PisethSuy",
  telegramUrl: "https://t.me/PisethSuy",
  githubUrl: "https://github.com/leakseth",
  linkedinUrl: "https://www.linkedin.com/in/suy-piseth-496182383/",
  resumeUrl: "/resume.pdf",
  profileImage: "/images/profile.jpg",
  yearsExperience: {
    en: "1+ Years",
    km: "១+ ឆ្នាំ",
  },
  location: {
    en: "Phnom Penh, Cambodia",
    km: "ភ្នំពេញ, កម្ពុជា",
  },
  timezone: "Asia/Phnom_Penh",
  utcLabel: "ICT (UTC+7)",
} as const;

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "backend",
    accent: "blue",
    enLabel: "Backend",
    kmLabel: "Backend",
    items: [
      "Java Spring Boot",
      "Spring Security",
      "PHP Laravel",
      "REST APIs",
      "Keycloak",
      "Swagger",
    ],
    enHighlights: [
      "RESTful APIs & Microservices (Spring Boot / Laravel)",
      "OAuth2, JWT & Keycloak Role-Based Security",
    ],
    kmHighlights: [
      "RESTful API និង Microservices (Spring Boot / Laravel)",
      "សុវត្ថិភាព OAuth2, JWT និងការបែងចែកសិទ្ធិ Keycloak",
    ],
  },
  {
    id: "frontend",
    accent: "emerald",
    enLabel: "Frontend",
    kmLabel: "Frontend",
    items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    enHighlights: [
      "SSR, App Router & SEO/GEO Optimization",
      "Responsive Design Systems & State Management",
    ],
    kmHighlights: [
      "SSR, App Router និងការបង្កើនប្រសិទ្ធភាព SEO/GEO",
      "ប្រព័ន្ធរចនា Responsive UI និងការគ្រប់គ្រង State",
    ],
  },
  {
    id: "databases",
    accent: "orange",
    enLabel: "Databases",
    kmLabel: "មូលដ្ឋានទិន្នន័យ",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Neon"],
    enHighlights: [
      "Normalized Schema Design & Query Indexing",
      "Serverless Pooling (Neon / Supabase) & Migrations",
    ],
    kmHighlights: [
      "ការរចនា Schema ត្រឹមត្រូវ និងការបង្កើនល្បឿន Query Indexing",
      "Serverless Pooling (Neon / Supabase) និង Migrations",
    ],
  },
  {
    id: "deploy",
    accent: "slate",
    enLabel: "Deploy & DevOps",
    kmLabel: "Deploy & DevOps",
    items: [
      "Linux VPS",
      "Railway",
      "Render",
      "Vercel",
      "Netlify",
      "Hostinger / cPanel",
      "Docker",
      "Git & GitHub",
      "Postman",
      "DBeaver",
    ],
    enHighlights: [
      "Ubuntu Linux VPS, Nginx Reverse Proxy & SSL",
      "Zero-Downtime CI/CD (Railway, Render, Vercel, cPanel)",
    ],
    kmHighlights: [
      "Ubuntu Linux VPS, Nginx Reverse Proxy និង SSL",
      "ការដាក់ឱ្យដំណើរការ CI/CD (Railway, Render, Vercel, cPanel)",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "project-brownpos",
    number: "01",
    slug: "brownpos-fullstack-pos-system",
    image: "/images/project-2.png",
    year: "2026",
    accent: "emerald",
    mockupType: "pos-erp",
    tags: ["React.js", "Spring Boot", "MySQL", "Tailwind CSS"],
    badges: ["ABA QR", "Full-Stack POS"],
    liveUrl: "https://github.com/leakseth/BrownPOS",
    repoUrl: "https://github.com/leakseth/BrownPOS",
    en: {
      category: "POS & Retail Operations",
      title: "BrownPOS – Full-Stack POS System",
      summary:
        "A complete Point of Sale system for small shops with product, inventory, and cash session management—featuring JWT auth, RBAC, split payments, refunds, ABA QR payment integration, and a normalized MySQL database.",
      client: "Full-Stack Personal Build",
      role: "Full-Stack Developer",
      duration: "Production Build",
      challenge:
        "Small retail shops needed an affordable, reliable POS workflow capable of handling daily cash sessions, split payments, refunds, and local ABA QR checkouts without losing inventory accuracy.",
      solution:
        "Engineered a Spring Boot REST API with JWT authentication and role-based access control backed by a normalized MySQL schema, paired with a responsive React.js & Tailwind CSS cashier and admin dashboard.",
      highlights: [
        "Complete POS checkout supporting split payments, refunds, and ABA QR payment integration",
        "Product catalog, real-time stock tracking, and structured cash-drawer session management",
        "Secure Spring Boot REST APIs with JWT authentication, RBAC, and normalized MySQL tables",
      ],
      metrics: [
        { label: "Payments", value: "ABA QR + Split" },
        { label: "Security", value: "JWT + RBAC" },
        { label: "Database", value: "MySQL" },
      ],
    },
    km: {
      category: "ប្រព័ន្ធ POS និងការគ្រប់គ្រងហាងលក់រាយ",
      title: "BrownPOS – ប្រព័ន្ធ POS Full-Stack ពេញលេញ",
      summary:
        "ប្រព័ន្ធគិតលុយ POS ពេញលេញសម្រាប់ហាងតូចៗ ដែលមានការគ្រប់គ្រងផលិតផល ស្តុក និងវេនសាច់ប្រាក់—រួមជាមួយ JWT Auth, RBAC, ការទូទាត់បំបែក, ការសងប្រាក់វិញ និងការទូទាត់ ABA QR លើ MySQL។",
      client: "គម្រោង Full-Stack ផ្ទាល់ខ្លួន",
      role: "អ្នកអភិវឌ្ឍន៍ Full-Stack",
      duration: "ប្រព័ន្ធពេញលេញ",
      challenge:
        "ហាងលក់រាយត្រូវការប្រព័ន្ធ POS ដែលងាយស្រួលប្រើ អាចគ្រប់គ្រងវេនសាច់ប្រាក់ ការបង់ប្រាក់បំបែក ការសងប្រាក់វិញ និងការស្កេន ABA QR ដោយរក្សាភាពត្រឹមត្រូវនៃស្តុក។",
      solution:
        "បានអភិវឌ្ឍ Spring Boot REST API ដែលមាន JWT និងការបែងចែកសិទ្ធិ RBAC លើមូលដ្ឋានទិន្នន័យ MySQL រួមជាមួយផ្ទាំងគ្រប់គ្រង React.js និង Tailwind CSS។",
      highlights: [
        "ការគិតលុយ POS ដែលគាំទ្រការបង់ប្រាក់បំបែក ការសងប្រាក់វិញ និងការទូទាត់ ABA QR",
        "ការគ្រប់គ្រងផលិតផល ស្តុកទំនិញ និងវេនបិទបើកសាច់ប្រាក់ប្រចាំថ្ងៃ",
        "ប្រព័ន្ធ Spring Boot REST API មានសុវត្ថិភាពជាមួយ JWT, RBAC និង MySQL",
      ],
      metrics: [
        { label: "ការទូទាត់", value: "ABA QR + Split" },
        { label: "សុវត្ថិភាព", value: "JWT + RBAC" },
        { label: "មូលដ្ឋានទិន្នន័យ", value: "MySQL" },
      ],
    },
  },
  {
    id: "project-ecommerce-app",
    number: "02",
    slug: "ecommerce-web-application",
    image: "/images/project-1.png",
    year: "June 2026 – Present",
    accent: "blue",
    mockupType: "khqr-ecommerce",
    tags: ["React.js", "Spring Boot", "PostgreSQL", "Docker"],
    badges: ["In Progress", "Spring Boot"],
    liveUrl: "https://github.com/leakseth/ecommerce-backend",
    repoUrl: "https://github.com/leakseth/ecommerce-backend",
    en: {
      category: "Full-Stack E-Commerce",
      title: "E-Commerce Web Application",
      summary:
        "A full-stack e-commerce platform with product browsing, authentication, cart management, and order placement—powered by secure Spring Boot RESTful APIs, transactional order processing, RBAC, PostgreSQL, and Docker.",
      client: "Full-Stack Personal Build",
      role: "Full-Stack Web Developer",
      duration: "June 2026 – Present",
      challenge:
        "Ensuring atomic inventory deduction and clean customer/admin permission boundaries across concurrent shopping carts and order checkouts.",
      solution:
        "Designed a containerized Spring Boot + PostgreSQL backend with transactional order processing and role-based access control (Customer & Admin), connected to a React.js storefront.",
      highlights: [
        "Transactional order processing preventing stock overselling under concurrent requests",
        "Role-based access control (RBAC) separating customer checkout and admin catalog management",
        "Containerized PostgreSQL & Spring Boot workflow using Docker for consistent deployment",
      ],
      metrics: [
        { label: "Backend", value: "Spring Boot" },
        { label: "Database", value: "PostgreSQL" },
        { label: "Runtime", value: "Docker" },
      ],
    },
    km: {
      category: "ប្រព័ន្ធលក់ទំនិញអនឡាញ Full-Stack",
      title: "កម្មវិធីគេហទំព័រលក់ទំនិញអនឡាញ (E-Commerce)",
      summary:
        "ប្រព័ន្ធលក់ទំនិញអនឡាញ Full-Stack ដែលមានការរុករកផលិតផល ការចូលគណនី កន្ត្រកទំនិញ និងការបញ្ជាទិញ—អភិវឌ្ឍដោយ Spring Boot REST API, Transactional Order, RBAC, PostgreSQL និង Docker។",
      client: "គម្រោង Full-Stack ផ្ទាល់ខ្លួន",
      role: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ Full-Stack",
      duration: "មិថុនា ២០២៦ – បច្ចុប្បន្ន",
      challenge:
        "ធានាការកាត់ស្តុកត្រឹមត្រូវក្នុងពេលតែមួយ និងការបែងចែកសិទ្ធិច្បាស់លាស់រវាងអតិថិជន និងអ្នកគ្រប់គ្រងនៅពេលមានការបញ្ជាទិញច្រើន។",
      solution:
        "បានរចនា Backend ដោយ Spring Boot + PostgreSQL ជាមួយ Transactional Order Processing និង RBAC ក្នុងបរិស្ថាន Docker ភ្ជាប់ជាមួយ React.js។",
      highlights: [
        "ដំណើរការបញ្ជាទិញបែប Transactional ការពារការលក់លើសស្តុក",
        "ប្រព័ន្ធបែងចែកសិទ្ធិ RBAC សម្រាប់អតិថិជន និងអ្នកគ្រប់គ្រងប្រព័ន្ធ",
        "ប្រើប្រាស់ Docker សម្រាប់រៀបចំ Spring Boot និង PostgreSQL ឱ្យដំណើរការដូចគ្នាគ្រប់បរិស្ថាន",
      ],
      metrics: [
        { label: "Backend", value: "Spring Boot" },
        { label: "មូលដ្ឋានទិន្នន័យ", value: "PostgreSQL" },
        { label: "ការដំឡើង", value: "Docker" },
      ],
    },
  },
  {
    id: "project-electronics-laravel",
    number: "03",
    slug: "electronics-ecommerce-laravel",
    image: "/images/project-4.png",
    year: "2025",
    accent: "slate",
    mockupType: "design-system",
    tags: ["Laravel Blade", "PHP Laravel", "MySQL"],
    badges: ["Laravel", "Admin CRUD"],
    liveUrl: "https://github.com/leakseth/ecommerce-dashboard",
    repoUrl: "https://github.com/leakseth/ecommerce-dashboard",
    en: {
      category: "Laravel Full-Stack Store",
      title: "Electronics E-Commerce & Admin Dashboard",
      summary:
        "A full-stack electronics e-commerce system built with Laravel Blade and MySQL—featuring an integrated admin dashboard for product management, full CRUD operations, authentication, and order tracking.",
      client: "Full-Stack Personal Build",
      role: "Full-Stack PHP Developer",
      duration: "Completed",
      challenge:
        "Building a complete server-rendered storefront and back-office admin dashboard where store staff can manage electronics inventory and track customer orders effortlessly.",
      solution:
        "Built an MVC PHP Laravel application using Blade templates and MySQL with clean Eloquent relationships, authentication middleware, full CRUD product workflows, and order status tracking.",
      highlights: [
        "Full CRUD product, category, and inventory management inside a dedicated admin dashboard",
        "Session-based authentication and route protection powered by Laravel middleware",
        "Relational MySQL database schema handling product catalog and customer order tracking",
      ],
      metrics: [
        { label: "Framework", value: "Laravel" },
        { label: "Templating", value: "Blade" },
        { label: "Database", value: "MySQL" },
      ],
    },
    km: {
      category: "ហាងលក់គ្រឿងអេឡិចត្រូនិក Laravel",
      title: "ប្រព័ន្ធលក់គ្រឿងអេឡិចត្រូនិក និងផ្ទាំង Admin",
      summary:
        "ប្រព័ន្ធលក់គ្រឿងអេឡិចត្រូនិក Full-Stack អភិវឌ្ឍដោយ Laravel Blade និង MySQL—មានផ្ទាំងគ្រប់គ្រង Admin សម្រាប់គ្រប់គ្រងផលិតផល CRUD ការផ្ទៀងផ្ទាត់គណនី និងតាមដានការបញ្ជាទិញ។",
      client: "គម្រោង Laravel Full-Stack",
      role: "អ្នកអភិវឌ្ឍន៍ PHP Laravel Full-Stack",
      duration: "បានបញ្ចប់",
      challenge:
        "បង្កើតគេហទំព័រលក់ទំនិញ និងផ្ទាំង Admin ដែលអនុញ្ញាតឱ្យបុគ្គលិកគ្រប់គ្រងផលិតផលអេឡិចត្រូនិក និងតាមដានស្ថានភាពការបញ្ជាទិញបានងាយស្រួល។",
      solution:
        "បានអភិវឌ្ឍកម្មវិធី PHP Laravel MVC ដោយប្រើ Blade និង MySQL រួមជាមួយ Eloquent ORM, Middleware សុវត្ថិភាព និងប្រព័ន្ធគ្រប់គ្រងការបញ្ជាទិញ។",
      highlights: [
        "ប្រព័ន្ធ CRUD ពេញលេញសម្រាប់ផលិតផល ប្រភេទទំនិញ និងស្តុកក្នុងផ្ទាំង Admin",
        "ប្រព័ន្ធចូលគណនី និងការពារផ្លូវចូលប្រើដោយ Laravel Middleware",
        "រចនាសម្ព័ន្ធមូលដ្ឋានទិន្នន័យ MySQL សម្រាប់កាតាឡុកផលិតផល និងការតាមដានការបញ្ជាទិញ",
      ],
      metrics: [
        { label: "Framework", value: "Laravel" },
        { label: "UI Engine", value: "Blade" },
        { label: "មូលដ្ឋានទិន្នន័យ", value: "MySQL" },
      ],
    },
  },
  {
    id: "project-user-management",
    number: "04",
    slug: "user-management-system",
    image: "/images/project-3.png",
    year: "2025",
    accent: "orange",
    mockupType: "booking-app",
    tags: ["React.js", "Spring Boot", "Spring Security", "Swagger"],
    badges: ["JWT Auth", "REST API"],
    liveUrl: "https://github.com/leakseth/user-management-backend",
    repoUrl: "https://github.com/leakseth/user-management-backend",
    en: {
      category: "Security & Identity App",
      title: "User Management System",
      summary:
        "A full-stack application featuring JWT authentication, protected API routes via Spring Security, complete user CRUD operations, and Swagger-documented REST APIs.",
      client: "Full-Stack Personal Build",
      role: "Full-Stack Developer",
      duration: "Completed",
      challenge:
        "Implementing stateless token-based authentication and clean API contracts between a React frontend and a Spring Boot backend.",
      solution:
        "Configured Spring Security with JWT request filters, clean RESTful user CRUD endpoints, interactive Swagger/OpenAPI documentation, and a responsive React.js management UI.",
      highlights: [
        "Stateless JWT authentication with protected Spring Security API routes",
        "Complete user lifecycle CRUD operations with clean validation and error handling",
        "Interactive Swagger / OpenAPI specification for rapid API testing and integration",
      ],
      metrics: [
        { label: "Auth", value: "JWT + Security" },
        { label: "API Docs", value: "Swagger" },
        { label: "Frontend", value: "React.js" },
      ],
    },
    km: {
      category: "ប្រព័ន្ធសុវត្ថិភាព និងគ្រប់គ្រងអ្នកប្រើប្រាស់",
      title: "ប្រព័ន្ធគ្រប់គ្រងអ្នកប្រើប្រាស់ (User Management)",
      summary:
        "កម្មវិធី Full-Stack ដែលមានការផ្ទៀងផ្ទាត់ JWT, ការការពារ API តាម Spring Security, ប្រតិបត្តិការ CRUD អ្នកប្រើប្រាស់ និងឯកសារ REST API តាម Swagger។",
      client: "គម្រោង Full-Stack ផ្ទាល់ខ្លួន",
      role: "អ្នកអភិវឌ្ឍន៍ Full-Stack",
      duration: "បានបញ្ចប់",
      challenge:
        "អនុវត្តការផ្ទៀងផ្ទាត់ដោយ Token (JWT) និងការតភ្ជាប់ API ដែលមានសុវត្ថិភាពរវាង React Frontend និង Spring Boot Backend។",
      solution:
        "បានកំណត់រចនាសម្ព័ន្ធ Spring Security ជាមួយ JWT Filters, RESTful CRUD Endpoints, ឯកសារ Swagger និងផ្ទាំងគ្រប់គ្រង React.js។",
      highlights: [
        "ការផ្ទៀងផ្ទាត់ JWT និងការការពារផ្លូវ API តាម Spring Security",
        "ប្រតិបត្តិការ CRUD អ្នកប្រើប្រាស់ពេញលេញជាមួយការផ្ទៀងផ្ទាត់ទិន្នន័យ",
        "ឯកសារ Swagger / OpenAPI សម្រាប់សាកល្បង និងតភ្ជាប់ API បានរហ័ស",
      ],
      metrics: [
        { label: "សុវត្ថិភាព", value: "JWT + Security" },
        { label: "ឯកសារ API", value: "Swagger" },
        { label: "Frontend", value: "React.js" },
      ],
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "service-websites",
    icon: "globe",
    pills: ["SEO & GEO", "Google Analytics (GA4)", "Google Ads Ready", "Next.js"],
    en: {
      title: "Business & Brand Websites",
      description:
        "High-speed, mobile-first company websites and landing pages engineered to rank on Google and AI search, complete with full conversion tracking and analytics.",
    },
    km: {
      title: "គេហទំព័រអាជីវកម្ម និងម៉ាកយីហោ",
      description:
        "គេហទំព័រក្រុមហ៊ុន និងទំព័រផ្សព្វផ្សាយល្បឿនលឿនសម្រាប់ទូរស័ព្ទ ដែលបង្កើនចំណាត់ថ្នាក់លើ Google និង AI Search ព្រមទាំងភ្ជាប់ប្រព័ន្ធវិភាគ និងតាមដានការលក់ពេញលេញ។",
    },
  },
  {
    id: "service-ecommerce",
    icon: "shopping-bag",
    pills: ["ABA PayWay", "KHQR", "Wing", "Next.js / Laravel"],
    en: {
      title: "E-Commerce & KHQR Payments",
      description:
        "Complete online stores with product management, order tracking, and local Cambodian payment integration.",
    },
    km: {
      title: "ប្រព័ន្ធលក់អនឡាញ និងការទូទាត់ KHQR",
      description:
        "ហាងលក់ទំនិញអនឡាញពេញលេញដែលមានការគ្រប់គ្រងផលិតផល តាមដានការបញ្ជាទិញ និងភ្ជាប់ប្រព័ន្ធទូទាត់ក្នុងស្រុកកម្ពុជាដោយផ្ទាល់។",
    },
  },
  {
    id: "service-systems",
    icon: "server",
    pills: ["Spring Boot", "Laravel", "PostgreSQL", "VPS / Cloud"],
    en: {
      title: "Custom Web Systems & Portals",
      description:
        "Tailored POS, inventory, booking, and internal admin dashboards built for reliability.",
    },
    km: {
      title: "ប្រព័ន្ធគេហទំព័រ និងផ្ទាំងគ្រប់គ្រងតាមតម្រូវការ",
      description:
        "ប្រព័ន្ធ POS គ្រប់គ្រងស្តុក ការកក់សេវាកម្ម និងផ្ទាំងគ្រប់គ្រងផ្ទៃក្នុងដែលរចនាឡើងសម្រាប់ស្ថិរភាព និងប្រសិទ្ធភាពខ្ពស់។",
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-seed-media",
    period: "Sep 2026 — Present",
    current: true,
    en: {
      role: "Web Developer",
      company: "Seed Media Solution",
      location: "Phnom Penh, Cambodia",
      summary:
        "Building and maintaining modern business websites, custom web applications, and responsive client interfaces—delivering clean full-stack solutions from development to production deployment.",
      highlights: [
        "Developing fast, mobile-first web experiences and custom features tailored to client goals",
        "Collaborating with the Seed Media Solution team on full-stack implementation, performance, and hosting",
      ],
    },
    km: {
      role: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ (Web Developer)",
      company: "Seed Media Solution",
      location: "ភ្នំពេញ, កម្ពុជា",
      summary:
        "អភិវឌ្ឍ និងថែទាំគេហទំព័រអាជីវកម្មទំនើប កម្មវិធីគេហទំព័រតាមតម្រូវការ និងផ្ទាំង UI ដែលដំណើរការល្អលើគ្រប់អេក្រង់ ចាប់ពីការសរសេរកូដរហូតដល់ការដាក់ឱ្យដំណើរការ។",
      highlights: [
        "បង្កើតគេហទំព័រល្បឿនលឿនសម្រាប់ទូរស័ព្ទ និងមុខងារតាមតម្រូវការរបស់អតិថិជន",
        "សហការជាមួយក្រុមការងារ Seed Media Solution លើការអភិវឌ្ឍ Full-Stack ប្រសិទ្ធភាព និងការដាក់ឱ្យដំណើរការ",
      ],
    },
  },
  {
    id: "exp-freelance",
    period: "Freelance · 2025 — 2026",
    en: {
      role: "Freelance Web & Backend Developer",
      company: "Independent · piseth.dev",
      location: "Phnom Penh, Cambodia",
      summary:
        "Delivered custom freelance web and backend projects directly for clients—spanning Java Spring Boot REST API development and personalized digital event experiences.",
      highlights: [
        "Built a custom client backend system using Java Spring Boot, REST APIs, and relational SQL database design",
        "Designed and developed an interactive mobile-first digital wedding invitation website for a client",
      ],
    },
    km: {
      role: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ និង Backend (Freelance)",
      company: "ឯករាជ្យ · piseth.dev",
      location: "ភ្នំពេញ, កម្ពុជា",
      summary:
        "អភិវឌ្ឍគម្រោងគេហទំព័រ និងប្រព័ន្ធ Backend តាមតម្រូវការផ្ទាល់សម្រាប់អតិថិជន រួមមានប្រព័ន្ធ Backend ដោយ Java Spring Boot និងគេហទំព័រធៀបការឌីជីថល។",
      highlights: [
        "បង្កើតប្រព័ន្ធ Backend សម្រាប់អតិថិជនដោយប្រើ Java Spring Boot, REST API និងមូលដ្ឋានទិន្នន័យ SQL",
        "រចនា និងអភិវឌ្ឍគេហទំព័រធៀបការឌីជីថល (Wedding Invitation) សម្រាប់អតិថិជនដែលស្អាត និងងាយស្រួលបើកលើទូរស័ព្ទ",
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-rupp",
    period: "2024 — Present",
    current: true,
    en: {
      degree: "Bachelor of Science in Computer Science",
      institution: "Royal University of Phnom Penh (RUPP)",
      description:
        "Undergraduate studies in Computer Science, algorithms, data structures, and software engineering.",
    },
    km: {
      degree: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រ ជំនាញវិទ្យាសាស្ត្រកុំព្យូទ័រ",
      institution: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
      description:
        "ការសិក្សាថ្នាក់បរិញ្ញាបត្រផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ ក្បួនដោះស្រាយ រចនាសម្ព័ន្ធទិន្នន័យ និងវិស្វកម្មសូហ្វវែរ។",
    },
  },
  {
    id: "edu-etec",
    period: "Completed",
    en: {
      degree: "Full-Stack Web Development (In-Person Training)",
      institution: "ETEC Center",
      description:
        "Hands-on engineering training covering C, C++, React.js, PHP, Laravel, and Java Spring Boot.",
    },
    km: {
      degree: "វគ្គបណ្តុះបណ្តាល Full-Stack Web Development (សិក្សាផ្ទាល់)",
      institution: "មជ្ឈមណ្ឌល ETEC (ETEC Center)",
      description:
        "ការបណ្តុះបណ្តាលអនុវត្តផ្ទាល់លើភាសា C, C++, React.js, PHP, Laravel និង Java Spring Boot។",
    },
  },
  {
    id: "edu-piseth-java",
    period: "Completed",
    en: {
      degree: "Reactive Systems & Software Design Patterns",
      institution: "Piseth Java School (Online)",
      description:
        "Deep-dive into enterprise Java architecture, non-blocking reactive programming, and clean software design patterns.",
    },
    km: {
      degree: "Reactive Systems និង Software Design Patterns",
      institution: "Piseth Java School (សិក្សាអនឡាញ)",
      description:
        "ការសិក្សាស៊ីជម្រៅលើស្ថាបត្យកម្ម Enterprise Java, ការសរសេរកម្មវិធី Non-blocking Reactive និង Design Patterns ស្តង់ដារ។",
    },
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    step: "01",
    icon: "compass",
    en: {
      title: "Discovery",
      subtitle: "Scope & Architecture",
      description:
        "Align on business goals, user flows, Khmer/English requirements, and backend/database architecture before writing code.",
    },
    km: {
      title: "ការសិក្សា និងរៀបចំផែនការ",
      subtitle: "វិសាលភាព និងស្ថាបត្យកម្ម",
      description:
        "ពិភាក្សាអំពីគោលដៅអាជីវកម្ម លំហូរអ្នកប្រើប្រាស់ តម្រូវការភាសាខ្មែរ/អង់គ្លេស និងស្ថាបត្យកម្ម Backend/Database ឱ្យច្បាស់លាស់ជាមុន។",
    },
  },
  {
    step: "02",
    icon: "code",
    en: {
      title: "Build",
      subtitle: "End-to-End Engineering",
      description:
        "Ship clean APIs (Spring Boot / Laravel) and responsive UIs (Next.js / React) with weekly live preview links on real devices.",
    },
    km: {
      title: "ការអភិវឌ្ឍន៍",
      subtitle: "វិស្វកម្មពេញលេញ Frontend & Backend",
      description:
        "អភិវឌ្ឍ API (Spring Boot / Laravel) និងផ្ទាំង UI (Next.js / React) ព្រមទាំងផ្តល់តំណភ្ជាប់សាកល្បងប្រចាំសប្តាហ៍លើទូរស័ព្ទជាក់ស្តែង។",
    },
  },
  {
    step: "03",
    icon: "rocket",
    en: {
      title: "Launch & Support",
      subtitle: "VPS / Cloud Deploy & Care",
      description:
        "Zero-downtime deployment on Linux VPS, Railway, Vercel, or Hostinger with SEO/GA4 setup and responsive Telegram support.",
    },
    km: {
      title: "ដាក់ឱ្យដំណើរការ និងគាំទ្រ",
      subtitle: "បង្ហោះលើ VPS / Cloud និងថែទាំ",
      description:
        "ដាក់ឱ្យដំណើរការលើ Linux VPS, Railway, Vercel ឬ Hostinger ដោយមានការតភ្ជាប់ SEO/GA4 និងផ្តល់ការគាំទ្ររហ័សតាម Telegram។",
    },
  },
];

export const UI_COPY = {
  en: {
    skipToContent: "Skip to main content",
    nav: {
      work: "Work",
      about: "About",
      services: "Services",
      stack: "Stack",
      experience: "Experience",
      letsTalk: "Let's Talk",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      commandShortcut: "Command Palette",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
    },
    hero: {
      availability: "Available for Freelance & Custom Web Projects",
      headlineStart: "End-to-end web engineering built for",
      headlineAccent: "speed and scale.",
      bio: "Full-Stack Web Developer in Phnom Penh building production platforms across Java Spring Boot, PHP Laravel, React.js, and Next.js—backed by reliable Linux VPS & Cloud Deployment.",
      ctaWork: "View Selected Work",
      ctaTelegram: "Chat on Telegram",
      ctaCopyEmail: "Copy Email",
      ctaCopied: "Email Copied",
      ctaDownloadCv: "Download CV",
      basedIn: "Based in Phnom Penh",
      experienceBadge: "1+ Years Shipping Web Products",
      portraitRole: "Full-Stack Web Developer",
      portraitHint: "Drop /images/profile.jpg to display photo",
    },
    browser: {
      url: "app.piseth.dev/system",
      previewTab: "Preview",
      codeTab: "Code",
      apiLatency: "API Latency",
      apiDelta: "-20%",
      apiValue: "22.4 ms",
      apiDesc: "Spring Boot & Laravel REST API",
      uptime: "Production Uptime",
      uptimeBadge: "Live",
      uptimeValue: "99.98%",
      uptimeDesc: "Vercel • Railway • Linux VPS",
      poolTitle: "DB Connection Pooling",
      poolSub: "Neon & Supabase Postgres",
      poolEnabledDesc: "Pooled connection active — 14ms",
      poolDisabledDesc: "Cold start fallback — 68ms",
      togglePool: "Toggle DB Connection Pooling",
    },
    work: {
      eyebrow: "SELECTED WORK",
      title: "Crafted for scale and speed.",
      subtitle:
        "Full-stack web applications, REST APIs, and retail systems I've architected and built with Spring Boot, Laravel, React.js, and SQL databases.",
      viewCaseStudy: "View Case Study",
      seeMoreGithub: "See more on GitHub",
      caseStudy: {
        close: "Close case study",
        client: "Project Type",
        role: "Role",
        duration: "Timeline",
        challenge: "The Challenge",
        solution: "Architecture & Solution",
        highlights: "Key Engineering Highlights",
        techStack: "Tech Stack",
        discussTelegram: "Discuss Similar Project on Telegram",
        viewGithub: "View on GitHub",
      },
    },
    bento: {
      eyebrow: "ABOUT & CRAFT",
      title: "Engineering meets visual precision.",
      stackTitle: "Core Stack",
      stackSubtitle: "Battle-tested tools for modern web products.",
      clockZone: "ICT (UTC+7)",
      clockCity: "Phnom Penh, Cambodia",
      clockStatus: "Responsive on Telegram",
      performanceLabel: "Performance",
      lighthouseBadge: "99+ Lighthouse",
      lighthouseScore: "99",
      lighthouseQuote:
        "“Speed is a feature. Every millisecond shaved off builds user trust.”",
      widgetEyebrow: "Interactive Micro-Widget",
      widgetTitle: "Component State Preview",
      widgetSubtitle: "Click to test tactile elevation & accent states.",
      widgetStates: {
        studio: { title: "Studio Mode", desc: "Elevated & Crisp" },
        edge: { title: "Edge Sync", desc: "Sub-15ms Global" },
        typesafe: { title: "Type-Safe", desc: "End-to-End Strict" },
      },
      widgetSwitch: "Switch",
    },
    services: {
      eyebrow: "FREELANCE SERVICES",
      title: "Custom web solutions for your business.",
      subtitle:
        "Whether you need an SEO-ready company website, a KHQR e-commerce store, or a custom internal ERP, every project is built cleanly and deployed ready to grow.",
    },
    experience: {
      expEyebrow: "EXPERIENCE",
      expTitle: "Where I've built.",
      eduEyebrow: "EDUCATION",
      eduTitle: "Academic background.",
      presentBadge: "Present",
      completedBadge: "Completed",
      processEyebrow: "HOW WE COLLABORATE",
      processTitle: "From idea to production in 3 clear steps.",
    },
    footer: {
      badge: "AVAILABLE FOR FREELANCE & CUSTOM WEB PROJECTS",
      title: "Need a website or custom web app? Let's build it.",
      subtitle:
        "From high-converting business sites and KHQR stores to Spring Boot & Laravel custom portals—message me directly for a clear timeline and quote.",
      telegramCta: "Get a Quote on Telegram",
      emailCta: "Copy Email",
      cvCta: "Download CV",
      copyright: "Built in Phnom Penh, Cambodia.",
    },
    command: {
      placeholder: "Type a command or search sections...",
      noResults: "No matching commands found.",
      groups: {
        navigation: "Navigation",
        actions: "Quick Actions",
        preferences: "Preferences",
      },
      items: {
        goWork: "Go to Selected Work",
        goAbout: "Go to About & Craft",
        goServices: "Go to Freelance Services",
        goStack: "Go to Core Tech Stack",
        goExperience: "Go to Experience & Education",
        copyEmail: "Copy Email Address",
        openTelegram: "Get a Quote on Telegram (@PisethSuy)",
        downloadCv: "Download CV (resume.pdf)",
        openGithub: "Open GitHub Profile",
        openLinkedin: "Open LinkedIn Profile",
        toggleTheme: "Toggle Dark / Light Theme",
        toggleLang: "Switch Language (EN / ខ្មែរ)",
      },
      close: "Close command palette",
      hintEsc: "ESC to close",
      hintEnter: "Enter to run",
    },
    toasts: {
      emailCopied: "Email copied: suyp8944@gmail.com",
      copyFailed: "Could not copy automatically — suyp8944@gmail.com",
      languageChanged: "Switched language to English",
      themeChangedDark: "Switched to Refined Dark Mode",
      themeChangedLight: "Switched to Warm Alabaster Light Mode",
    },
  },
  km: {
    skipToContent: "រំលងទៅខ្លឹមសារសំខាន់",
    nav: {
      work: "ស្នាដៃ",
      about: "អំពីខ្ញុំ",
      services: "សេវាកម្ម",
      stack: "បច្ចេកវិទ្យា",
      experience: "បទពិសោធន៍",
      letsTalk: "ពិភាក្សាការងារ",
      menuOpen: "បើកម៉ឺនុយ",
      menuClose: "បិទម៉ឺនុយ",
      commandShortcut: "បញ្ជីពាក្យបញ្ជា",
      themeToDark: "ប្តូរទៅផ្ទៃងងឹត",
      themeToLight: "ប្តូរទៅផ្ទៃភ្លឺ",
    },
    hero: {
      availability: "ទទួលធ្វើគម្រោង Freelance និងគេហទំព័រតាមតម្រូវការ",
      headlineStart: "វិស្វកម្មគេហទំព័រពេញលេញសម្រាប់",
      headlineAccent: "ល្បឿន និងការពង្រីកប្រព័ន្ធ។",
      bio: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ Full-Stack នៅភ្នំពេញ ដែលបង្កើតប្រព័ន្ធជាក់ស្តែងដោយប្រើ Java Spring Boot, PHP Laravel, React.js, Next.js រួមជាមួយការដាក់ឱ្យដំណើរការលើ Linux VPS និង Cloud ប្រកបដោយទំនុកចិត្ត។",
      ctaWork: "មើលស្នាដៃពិសេស",
      ctaTelegram: "ជជែកតាម Telegram",
      ctaCopyEmail: "ចម្លងអ៊ីមែល",
      ctaCopied: "បានចម្លងអ៊ីមែល",
      ctaDownloadCv: "ទាញយកប្រវត្តិរូប (CV)",
      basedIn: "មានមូលដ្ឋាននៅភ្នំពេញ",
      experienceBadge: "បទពិសោធន៍ ១+ ឆ្នាំក្នុងការអភិវឌ្ឍន៍គេហទំព័រ",
      portraitRole: "អ្នកអភិវឌ្ឍន៍គេហទំព័រ Full-Stack",
      portraitHint: "ដាក់រូបភាពនៅ /images/profile.jpg",
    },
    browser: {
      url: "app.piseth.dev/system",
      previewTab: "មើលជាមុន",
      codeTab: "កូដ",
      apiLatency: "ល្បឿន API Latency",
      apiDelta: "-20%",
      apiValue: "22.4 ms",
      apiDesc: "Spring Boot & Laravel REST API",
      uptime: "ស្ថិរភាពប្រព័ន្ធ Production",
      uptimeBadge: "Live",
      uptimeValue: "99.98%",
      uptimeDesc: "Vercel • Railway • Linux VPS",
      poolTitle: "DB Connection Pooling",
      poolSub: "Neon & Supabase Postgres",
      poolEnabledDesc: "ការតភ្ជាប់ Pooled សកម្ម — 14ms",
      poolDisabledDesc: "ការតភ្ជាប់ Cold Start — 68ms",
      togglePool: "បើក ឬបិទ DB Connection Pooling",
    },
    work: {
      eyebrow: "ស្នាដៃពិសេស",
      title: "រចនាឡើងសម្រាប់ល្បឿន និងការពង្រីក។",
      subtitle:
        "កម្មវិធីគេហទំព័រ Full-Stack, REST API និងប្រព័ន្ធលក់រាយដែលខ្ញុំបានរចនា និងអភិវឌ្ឍដោយប្រើ Spring Boot, Laravel, React.js និងមូលដ្ឋានទិន្នន័យ SQL។",
      viewCaseStudy: "មើលព័ត៌មានលម្អិត",
      seeMoreGithub: "មើលគម្រោងបន្ថែមលើ GitHub",
      caseStudy: {
        close: "បិទផ្ទាំងព័ត៌មានលម្អិត",
        client: "ប្រភេទគម្រោង",
        role: "តួនាទី",
        duration: "រយៈពេល",
        challenge: "បញ្ហាប្រឈម",
        solution: "ដំណោះស្រាយ និងស្ថាបត្យកម្ម",
        highlights: "ចំណុចលេចធ្លោផ្នែកបច្ចេកទេស",
        techStack: "បច្ចេកវិទ្យាដែលប្រើ",
        discussTelegram: "ពិភាក្សាគម្រោងស្រដៀងគ្នាតាម Telegram",
        viewGithub: "មើលលើ GitHub",
      },
    },
    bento: {
      eyebrow: "អំពីខ្ញុំ និងសិល្បៈកូដ",
      title: "វិស្វកម្មរួមបញ្ចូលភាពល្អិតល្អន់នៃការរចនា។",
      stackTitle: "បច្ចេកវិទ្យាស្នូល",
      stackSubtitle: "ឧបករណ៍ស្តង់ដារសម្រាប់ផលិតផលគេហទំព័រទំនើប។",
      clockZone: "ICT (UTC+7)",
      clockCity: "ភ្នំពេញ, កម្ពុជា",
      clockStatus: "ឆ្លើយតបរហ័សតាម Telegram",
      performanceLabel: "ប្រសិទ្ធភាព",
      lighthouseBadge: "99+ Lighthouse",
      lighthouseScore: "99",
      lighthouseQuote:
        "«ល្បឿនគឺជាគុណភាពសំខាន់។ រាល់មិល្លីវិនាទីដែលកាត់បន្ថយបាន បង្កើនទំនុកចិត្តរបស់អ្នកប្រើប្រាស់។»",
      widgetEyebrow: "សមាសភាគអន្តរកម្ម",
      widgetTitle: "ការសាកល្បងសមាសភាគ UI",
      widgetSubtitle: "ចុចដើម្បីសាកល្បងរចនាបថ និងពណ៌បន្ថែម។",
      widgetStates: {
        studio: { title: "Studio Mode", desc: "ស្រស់ស្អាត និងច្បាស់លាស់" },
        edge: { title: "Edge Sync", desc: "ល្បឿនក្រោម 15ms សកល" },
        typesafe: { title: "Type-Safe", desc: "តឹងរ៉ឹង End-to-End" },
      },
      widgetSwitch: "ប្តូរ",
    },
    services: {
      eyebrow: "សេវាកម្ម FREELANCE",
      title: "ដំណោះស្រាយគេហទំព័រតាមតម្រូវការសម្រាប់អាជីវកម្មអ្នក។",
      subtitle:
        "មិនថាអ្នកត្រូវការគេហទំព័រក្រុមហ៊ុន SEO, ហាងលក់ទំនិញអនឡាញ KHQR ឬប្រព័ន្ធ ERP ផ្ទៃក្នុងទេ រាល់គម្រោងត្រូវបានសរសេរយ៉ាងស្អាត និងដាក់ឱ្យដំណើរការរួចជាស្រេច។",
    },
    experience: {
      expEyebrow: "បទពិសោធន៍ការងារ",
      expTitle: "កន្លែងដែលខ្ញុំបានអភិវឌ្ឍ។",
      eduEyebrow: "ការអប់រំ",
      eduTitle: "ប្រវត្តិការសិក្សា។",
      presentBadge: "បច្ចុប្បន្ន",
      completedBadge: "បានបញ្ចប់",
      processEyebrow: "របៀបធ្វើការជាមួយគ្នា",
      processTitle: "ពីគំនិតទៅជាផលិតផលជាក់ស្តែងក្នុង ៣ ជំហាន។",
    },
    footer: {
      badge: "ទទួលធ្វើគម្រោង FREELANCE និងគេហទំព័រតាមតម្រូវការ",
      title: "ត្រូវការគេហទំព័រ ឬប្រព័ន្ធកម្មវិធីតាមតម្រូវការមែនទេ? មកបង្កើតជាមួយគ្នា។",
      subtitle:
        "ចាប់ពីគេហទំព័រអាជីវកម្ម និងហាងអនឡាញ KHQR រហូតដល់ប្រព័ន្ធ Spring Boot & Laravel—ផ្ញើសារមកខ្ញុំផ្ទាល់ដើម្បីសាកសួរតម្លៃ និងកាលវិភាគ។",
      telegramCta: "សាកសួរតម្លៃតាម Telegram",
      emailCta: "ចម្លងអ៊ីមែល",
      cvCta: "ទាញយក CV",
      copyright: "បង្កើតឡើងនៅភ្នំពេញ, កម្ពុជា។",
    },
    command: {
      placeholder: "វាយពាក្យបញ្ជា ឬស្វែងរកផ្នែក...",
      noResults: "រកមិនឃើញពាក្យបញ្ជាដែលត្រូវគ្នាទេ។",
      groups: {
        navigation: "ការរុករក",
        actions: "សកម្មភាពរហ័ស",
        preferences: "ការកំណត់",
      },
      items: {
        goWork: "ទៅកាន់ ស្នាដៃពិសេស",
        goAbout: "ទៅកាន់ អំពីខ្ញុំ និងសិល្បៈកូដ",
        goServices: "ទៅកាន់ សេវាកម្ម Freelance",
        goStack: "ទៅកាន់ បច្ចេកវិទ្យាស្នូល",
        goExperience: "ទៅកាន់ បទពិសោធន៍ និងការអប់រំ",
        copyEmail: "ចម្លងអាសយដ្ឋានអ៊ីមែល",
        openTelegram: "សាកសួរតម្លៃតាម Telegram (@PisethSuy)",
        downloadCv: "ទាញយកប្រវត្តិរូប (resume.pdf)",
        openGithub: "បើកគណនី GitHub",
        openLinkedin: "បើកគណនី LinkedIn",
        toggleTheme: "ប្តូរផ្ទៃងងឹត / ភ្លឺ",
        toggleLang: "ប្តូរភាសា (EN / ខ្មែរ)",
      },
      close: "បិទបញ្ជីពាក្យបញ្ជា",
      hintEsc: "ESC ដើម្បីបិទ",
      hintEnter: "Enter ដើម្បីអនុវត្ត",
    },
    toasts: {
      emailCopied: "បានចម្លងអ៊ីមែល៖ suyp8944@gmail.com",
      copyFailed: "មិនអាចចម្លងដោយស្វ័យប្រវត្តិបានទេ — suyp8944@gmail.com",
      languageChanged: "បានប្តូរភាសាទៅជា ភាសាខ្មែរ",
      themeChangedDark: "បានប្តូរទៅផ្ទៃងងឹត (Dark Mode)",
      themeChangedLight: "បានប្តូរទៅផ្ទៃភ្លឺ (Light Mode)",
    },
  },
} as const;
