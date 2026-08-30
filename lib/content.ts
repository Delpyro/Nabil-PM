export const profile = {
  name: "Muhammad Nabil Putra Monti",
  role: "Full-Stack Developer · Informatics Student",
  location: "Purwokerto, Indonesia",
  email: "nabiln41317@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/muhammad-nabil-putra-monti-892947290/",
  resume:
    "https://drive.google.com/file/d/1ZH01NXzBD_CrtPP7etaoyJH_tLKSLnKG/view?usp=drive_link",
  intro:
    "Informatics student building production systems, not just demos — from an internal helpdesk platform used by Bank NTT to ruangjuang.id, an exam-prep platform serving 1,000+ active users.",
};

export const selectedWork = {
  index: "01",
  label: "Selected Work",
  name: "ruangjuang.id",
  period: "2025 — Present",
  summary:
    "A live SKD tryout and exam-preparation platform, built and operated independently end to end.",
  problem:
    "Existing tryout platforms for Indonesia's civil-service exam (SKD) were generic and gave no real feedback loop — students got a score, not an explanation.",
  solution:
    "Built a full CBT engine supporting multiple attempts, enforced review flows, and a discussion/pembahasan page so every question comes with reasoning. Integrated Midtrans payments with a three-layer pending-order recovery flow (webhook → localStorage bridge → mount-time check) to handle real payment edge cases.",
  impact: [
    "1,000+ active users",
    "40% reduction in backup storage via data compression",
    "Full admin CRUD for tryouts, bundles, questions, and promos",
  ],
  stack: ["Laravel 12", "Next.js App Router", "PostgreSQL", "Midtrans", "Zustand"],
};

export const experience = [
  {
    index: "02",
    org: "PT Bali Internasional Teknologi",
    role: "Full Stack Developer Intern",
    period: "Jul 2025 — Aug 2025",
    location: "Denpasar, Bali",
    description:
      "Designed and deployed an end-to-end internal helpdesk application for Bank NTT. Independently built backend architecture with FastAPI and PostgreSQL, integrated with a React TSX frontend.",
    impact: "Reduced average ticket routing time by 30%.",
    stack: ["FastAPI", "PostgreSQL", "React (TSX)"],
  },
];

export const projects = [
  {
    name: "Yayasan Pendidikan Information System",
    period: "In progress",
    description:
      "Large-scale integrated information system for an educational foundation — coordinating gap analysis between architectural documents and student work-breakdown packages.",
  },
  {
    name: "Desa Kebanggan Village Profile",
    period: "2025",
    url: "https://desa-kebanggan.vercel.app/",
    description:
      "Static village profile site built during KKN community service, deployed on Vercel with a WhatsApp-based contact flow.",
  },
  {
    name: "Cafeora — Purwokerto Café Directory",
    period: "2025",
    url: "https://cafeora.vercel.app/",
    image: "/image/cafeora.png",
    description:
      "Static café-listing site for Purwokerto, also used for a group HaKI/copyright registration.",
  },
  {
    name: "IKAMMI Unsoed",
    period: "2025",
    url: "https://ikammi.vercel.app/",
    image: "/image/ikammi.png",
    description:
      "Website for Ikatan Keluarga Mahasiswa Minang at Universitas Jenderal Soedirman.",
  },
];

export const toolkit = [
  { name: "Laravel", detail: "3+ full-stack applications shipped with Laravel & Livewire" },
  { name: "FastAPI", detail: "20+ RESTful endpoints for enterprise data processing" },
  { name: "React & Next.js", detail: "30+ reusable UI components in production" },
  { name: "Tailwind, shadcn/ui & Mantine", detail: "Modern styling, utility-first CSS, and accessible component architectures" },
  { name: "PostgreSQL / SQL", detail: "Relational schemas with 10+ interconnected tables" },
  { name: "Docker & Postman", detail: "Containerized deployments and comprehensive API testing/documentation" },
  { name: "Git & GitHub", detail: "Version control, code review, and collaborative team workflows" },
  { name: "Figma", detail: "UI/UX design, wireframing, and interactive product prototyping" },
  { name: "Machine Learning", detail: "Random Forest & KNN models with Pandas / scikit-learn" },
];

export const education = {
  index: "03",
  school: "Universitas Jenderal Soedirman",
  degree: "Bachelor of Informatics",
  gpa: "3.73 / 4.00",
  period: "Aug 2023 — Jul 2026",
  involvement: [
    "Sponsorship Staff, Rektor Cup & SNFC — secured funding from 5+ external sponsors",
    "Equipment & Logistics Staff, Permira Informatika — 150+ participant event",
    "Creative Media Coordinator, Unsoed Football Club — +40% digital visibility",
  ],
};

export const certificates = [
  {
    name: "Building Database Applications in PHP",
    issuer: "University of Michigan (Coursera)",
    year: "2026",
    url: "https://coursera.org/verify/41B4L1QY2TX7",
    image: "/image/sertif/php_coursera-1.png",
  },
  {
    name: "Sertifikat Kelulusan Magang (Sangat Memuaskan)",
    issuer: "PT Bali Internasional Teknologi",
    year: "2025",
    image: "/image/sertif/magang_PT_BIT-1.png",
  },
  {
    name: "Kotlin Programming",
    issuer: "Udemy",
    year: "2025",
    image: "/image/sertif/kotlin_udemy-1.png",
  },
  {
    name: "Laravel Eloquent",
    issuer: "Codepolitan",
    year: "2025",
    image: "/image/sertif/laravel_eloquent-1.png",
  },
  {
    name: "Laravel Database",
    issuer: "Codepolitan",
    year: "2025",
    image: "/image/sertif/laravel_database-1.png",
  },
  {
    name: "Laravel Blade",
    issuer: "Codepolitan",
    year: "2025",
    image: "/image/sertif/laravel_blade_codepolitan-1.png",
  },
  {
    name: "Laravel Validation",
    issuer: "Codepolitan",
    year: "2025",
    image: "/image/sertif/laravel_validation-1.png",
  },
  {
    name: "Penghargaan Koordinator Divisi Media & Kreatif",
    issuer: "Unsoed Football Club",
    year: "2026",
    image: "/image/sertif/koor_medkre_ufc.png",
  },
];
