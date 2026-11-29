/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Kirthiga M', // shown in navbar, footer, hero, about
  pageTitle: 'Kirthiga M – Full Stack Developer', // browser tab title
  role: 'Full Stack Developer', // footer subtitle
  email: 'kirthigesh2324@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '918667737898',
  whatsappMessage: 'Hi, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'FULL STACK DEVELOPER • WEB DEVELOPER',
  headline: 'KIRTHIGA M', // big text, use CAPS
  roles: ['FULL STACK DEVELOPER', 'WEB DEVELOPER'] as [string, string],
  tagline: 'Building practical, responsive web applications with React, Django, Python and modern databases.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Kirthiga M',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'BUILDING PRACTICAL WEB EXPERIENCES',
  redWords: ['PRACTICAL', 'EXPERIENCES'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Full Stack · React · Django',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Kirthiga M',
  portraitCaption: 'Full Stack Developer', // small red text under the name on the photo
  paragraphs: [
    'Entry-level full stack developer with internship experience in React.js, Django, Python, JavaScript and database technologies. I build responsive interfaces and practical applications with REST API integration, CRUD operations and database-driven workflows.',
    'I am currently pursuing an M.Sc. in Artificial Intelligence and Data Science at Alagappa University in Karaikudi, and hold a B.Sc. in Information Technology with 82.22%. I am seeking opportunities to contribute to real-world software projects and continue growing as a developer.',
  ],
  technologies: ['React.js', 'Django', 'Python', 'JavaScript', 'MySQL', 'MongoDB'],
  focus: ['REST APIs', 'Responsive UI', 'Database Integration'],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/kirthiga2304' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/kirthiga-murugesan' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'Frontend Development', category: 'React.js · JavaScript · HTML5 · CSS3', level: 'Advanced' },
  { name: 'Backend Development', category: 'Django · Flask · REST APIs', level: 'Advanced' },
  { name: 'Python', category: 'Python · Django · Flask', level: 'Advanced' },
  { name: 'Databases', category: 'MySQL · SQLite · MongoDB', level: 'Proficient' },
  { name: 'WordPress', category: 'CMS · Responsive Websites', level: 'Proficient' },
  { name: 'Tools & Workflow', category: 'Git · GitHub · Postman · Vercel', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = ['React', 'JavaScript', 'Python', 'PostgreSQL', 'SQLite', 'Django'];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'project-one',
    kind: 'software',
    title: 'Online Test Creation & Monitoring',
    subtitle: 'Online examination with webcam proctoring',
    category: 'Full Stack',
    poster: '/assets/thumbnails/project-1-1.jpg',
    description:
      'A real-time online assessment platform built with React.js and Django REST Framework. This screenshot shows the student attending a timed test with webcam-based proctoring and activity monitoring.',
    tags: ['React.js', 'Django REST Framework', 'Webcam Proctoring'],
  },
  {
    id: 'project-two',
    kind: 'software',
    title: 'Online Test Platform – Dashboard & Profile',
    subtitle: 'Student dashboard and user profile',
    category: 'Frontend',
    poster: '/assets/thumbnails/project-2-1.jpg',
    description:
      'Student dashboard and user profile screens from the online test platform. The dashboard provides a clear interface for students to access examination features and view their account information.',
    tags: ['React.js', 'JavaScript', 'UI Design'],
  },
  {
    id: 'project-three',
    kind: 'software',
    title: 'SRK ADS – Home Page',
    subtitle: 'Agency introduction, hero and services',
    category: 'Frontend',
    poster: '/assets/thumbnails/project-3-1.jpg',
    description:
      'The SRK ADS advertisement agency website home page, featuring a hero section, about section and services section. Designed to present the agency, its offerings and business information through a responsive interface.',
    tags: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'project-four',
    kind: 'software',
    title: 'SRK ADS – Advertisements & Brands',
    subtitle: 'Professional advertisements and brand showcase',
    category: 'Frontend',
    poster: '/assets/thumbnails/project-4-1.jpg',
    description:
      'A section of the SRK ADS website showcasing professional advertisements, creative promotional content and brand-related visuals in an organized layout.',
    tags: ['React.js', 'CSS3', 'Responsive Design'],
  },
  {
    id: 'project-five',
    kind: 'software',
    title: 'SRK ADS – About Page',
    subtitle: 'Agency profile and company information',
    category: 'Frontend',
    poster: '/assets/thumbnails/project-5-1.jpg',
    description:
      'The About page of the SRK ADS website, presenting information about the agency and its business identity through a structured layout consistent with the website design.',
    tags: ['React.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'project-six',
    kind: 'software',
    title: 'QR Hub – Generator & Scanner',
    subtitle: 'QR code generation and scanning web app',
    category: 'Web App',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description:
      'QR Hub is a React.js and Vite web application with separate home and scanner pages. The home page provides QR code generation features, while the scanner page allows users to scan and read QR codes.',
    tags: ['React.js', 'Vite', 'Tailwind CSS'],
  },
];
/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  { id: 'service-1', title: 'Full Stack Development', priceLabel: 'React + Django', price: 'Web Applications', featured: true },
  { id: 'service-2', title: 'Frontend Development', priceLabel: 'React.js', price: 'Responsive UI', featured: false },
  { id: 'service-3', title: 'Backend & REST APIs', priceLabel: 'Django / Flask', price: 'CRUD & Integration', featured: false },
  { id: 'service-4', title: 'Database Integration', priceLabel: 'SQL & NoSQL', price: 'MySQL / MongoDB', featured: false },
  { id: 'service-5', title: 'WordPress Websites', priceLabel: 'CMS Development', price: 'Responsive Content', featured: false },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '+', label: 'Core Projects' },
  { id: 'stat-2', value: 2, suffix: '+', label: 'Internship Roles' },
  { id: 'stat-3', value: 82, suffix: '.22%', label: 'B.Sc. Percentage' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
