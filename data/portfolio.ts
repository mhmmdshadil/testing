/**
 * The single source of truth for everything shown on the site.
 * Replace this file with API or database calls later; components only import from here.
 *
 * Any string that starts with "[Add" is a placeholder for information not yet
 * provided. It is visible (highlighted) in `npm run dev` and hidden in production.
 */

export type Media = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  title: string;
  /** One line, used on the homepage. */
  summary: string;
  description: string;
  longDescription: string;
  category: string;
  role: string;
  technologies: string[];
  year: string;
  status: "Live" | "In progress" | "Archived";
  /** Set this to replace the built-in illustration with a real screenshot. */
  thumbnail?: Media;
  gallery: (Media & { caption: string })[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  published: boolean;
  motivation: string[];
  approach: string[];
  features: string[];
  contribution: string[];
  outcome: string[];
};

export type Position = {
  title: string;
  description?: string;
  responsibilities: string[];
  skills: string[];
};

export type ExperienceCategory = "community" | "technical" | "creative";

export type Experience = {
  id: string;
  organization: string;
  organizationNote?: string;
  category: ExperienceCategory;
  /** "YYYY-MM" or "YYYY" */
  startDate: string;
  /** null means the role is current */
  endDate: string | null;
  logo?: Media;
  order: number;
  positions: Position[];
};

export const profile = {
  name: "Muhammed Shadil MP",
  shortName: "shadil",
  label: "Hello, I'm Muhammed Shadil MP",
  headline: ["Building for the web.", "Exploring beyond the code."],
  intro: [
    "I'm an Information Technology undergraduate, developer, and creative enthusiast who enjoys turning ideas into useful digital experiences.",
    "From developing web applications and experimenting with UI/UX to contributing to tech communities, I'm always exploring what's possible with technology.",
  ],
  location: "Malappuram, Kerala, India",
  studyLine: "B.Tech IT, Government Engineering College Palakkad",
  seoDescription:
    "Portfolio of Muhammed Shadil MP, an Information Technology undergraduate and developer at Government Engineering College Palakkad.",
  about: [
    "I'm Muhammed Shadil MP, an Information Technology undergraduate at Government Engineering College Palakkad.",
    "I'm interested in building meaningful digital experiences, exploring the intersection of technology and design, and contributing to developer communities.",
    "Over time, I've worked on websites, web applications, technical initiatives, and student-led projects. I enjoy experimenting with new tools, solving problems, and collaborating with people to turn ideas into something tangible.",
  ],
  /** Add a file under public/images/profile and describe it here to show a photo on About. */
  photo: undefined as Media | undefined,
};

export const contact = {
  email: "muhammedshadilmp7@gmail.com",
  headline: "Have something interesting in mind?",
  text: "I'm always interested in connecting with people, exploring opportunities, collaborating on projects, and discussing interesting ideas around technology and design.",
};

export const socials = [
  { label: "GitHub", handle: "@mhmmdshadil", url: "https://github.com/mhmmdshadil" },
  { label: "LinkedIn", handle: "in/mhmmdshadil", url: "https://www.linkedin.com/in/mhmmdshadil/" },
];

export const education = [
  {
    institution: "Government Engineering College Palakkad",
    degree: "B.Tech, Information Technology",
    note: "Second Year Undergraduate",
  },
];

export const skills = [
  { group: "Web development", items: ["HTML", "CSS"] },
  { group: "Programming", items: ["Python", "C", "Java"] },
  { group: "Tools and development", items: ["Git", "GitHub", "Discord Systems", "Prompt Engineering", "Agentic Development"] },
  { group: "Design and creative", items: ["UI/UX Design", "Poster Design", "Documentation", "Basic Video Editing"] },
];

export const projectTechnologies = [
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Vite",
  "FastAPI",
  "PostgreSQL",
  "Firebase",
  "Google Sheets API",
  "PapaParse",
  "Framer Motion",
];

export const interests = [
  "Web Development",
  "Open Source",
  "UI/UX and Interaction Design",
  "AI-Assisted Development",
  "Technical Communities",
  "Creative Digital Experiences",
];

const simulatorImages = "/images/projects/cursor-anxiety-simulator";

export const projects: Project[] = [
  {
    slug: "kalastra-leaderboard",
    title: "Kalastra Leaderboard",
    summary: "Live rankings and scores for a college arts event.",
    description:
      "A live leaderboard website developed for Indira Gandhi Training College's Arts Event, allowing event rankings and scores to update live.",
    longDescription:
      "Kalastra Leaderboard is the scoreboard for the Arts Event at Indira Gandhi Training College. Rankings and scores update live on the website.",
    category: "Event Tool / Web Application",
    role: "Developer",
    technologies: ["Next.js 15", "React 19", "Tailwind CSS 4", "Firebase", "Google Sheets API", "PapaParse"],
    year: "2026",
    status: "Live",
    gallery: [],
    liveUrl: "https://kalastra-leaderboard.vercel.app/",
    featured: true,
    published: true,
    motivation: ["Built so that the event's rankings and scores could update live on a website."],
    approach: [
      "A Next.js 15 and React 19 application styled with Tailwind CSS 4, with Firebase, the Google Sheets API and PapaParse in the stack.",
      "[Add development process: how a score travels from entry to the screen]",
    ],
    features: ["Leaderboard of event rankings", "Scores that update live"],
    contribution: ["[Add your specific contribution]"],
    outcome: [
      "Developed for Indira Gandhi Training College's Arts Event.",
      "[Add outcome and what you learned]",
    ],
  },
  {
    slug: "spec2is",
    title: "Spec2IS",
    summary: "Finds the Indian Standards behind a procurement specification.",
    description:
      "An Indian Standards finder designed to help procurement officers identify relevant standards and simplify specification writing.",
    longDescription:
      "Spec2IS is an AI-powered Indian Standards co-pilot. It matches technical specifications against official BIS records so procurement officers can find the standards that apply.",
    category: "Hackathon Project / Full-Stack Application",
    role: "[Add your role in the team]",
    technologies: ["Next.js", "PostgreSQL", "FastAPI"],
    year: "2026",
    status: "Live",
    gallery: [],
    liveUrl: "https://spec2icfrontend.vercel.app/",
    featured: true,
    published: true,
    motivation: [
      "Procurement officers need to know which Indian Standards apply before they can write a specification. Spec2IS is designed to make that step simpler.",
    ],
    approach: [
      "A web frontend backed by a FastAPI service and a PostgreSQL database.",
      "[Add development process: how specifications are matched to standards]",
    ],
    features: [
      "Search for the Indian Standards relevant to a specification",
      "Matching against official BIS records",
      "Up to 10 candidate standards, with a collapsible compact view",
      "Progress indicators while the server works",
    ],
    contribution: ["[Add your specific contribution]"],
    outcome: ["Qualified for the internal round of Smart India Hackathon.", "[Add what you learned]"],
  },
  {
    slug: "cursor-anxiety-simulator",
    title: "Cursor Anxiety Simulator",
    summary: "An interface that frustrates you on purpose, and watches how you react.",
    description:
      "An interactive UX experiment intentionally designed to frustrate users using dark patterns, while tracking how they react in real time.",
    longDescription:
      "Thirteen short tasks, each built around a different kind of interface friction. While you work through them, the app watches your cursor and shows your stress level live.",
    category: "Interactive UX Experiment",
    role: "Developer",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    year: "2026",
    status: "Live",
    thumbnail: {
      src: `${simulatorImages}/task-02-cover.webp`,
      width: 1408,
      height: 1056,
      alt: "Task 02 of the simulator: eight conflicting buttons, only one of which moves you forward",
    },
    gallery: [
      { src: `${simulatorImages}/intro.webp`, width: 1600, height: 1000, alt: "Simulator start screen", caption: "The start screen sets out what is being measured." },
      { src: `${simulatorImages}/task-01.webp`, width: 1600, height: 1000, alt: "Task 01, The Waiting Game", caption: "Task 01: a button that takes too long to respond." },
      { src: `${simulatorImages}/task-02.webp`, width: 1600, height: 1000, alt: "Task 02, Confusing Buttons", caption: "Task 02: working out which button actually works." },
    ],
    liveUrl: "https://cursor-anxiety-simulator.vercel.app/",
    repoUrl: "https://github.com/mhmmdshadil/cursor-anxiety-simulator",
    featured: true,
    published: true,
    motivation: ["To explore the ethical boundaries of interaction design by letting people feel what dark patterns do."],
    approach: [
      "Each task is its own screen, so attention stays on one kind of friction at a time.",
      "Missed targets, rage-clicks and hesitation feed a live stress meter. The final report plots Precision, Tempo, Control, Agitation and Friction on a radar chart.",
    ],
    features: [
      "The Waiting Game", "Confusing Buttons", "Moving Target", "Too Many Choices", "Constant Interruptions",
      "Artificial Pressure", "Fake Loading Bars", "Unclear Instructions", "Late Errors", "Tricky Clicks",
      "Tiny Buttons", "Dodging Buttons", "Forced Waiting",
    ],
    contribution: ["[Add your specific contribution]"],
    outcome: ["[Add outcome and what you learned]"],
  },
  {
    slug: "cashflow",
    title: "CashFlow",
    summary: "A simple tracker for income, expenses and history.",
    description: "A simple expense tracker for managing income, expenses, and transaction history.",
    longDescription:
      "CashFlow keeps a running balance from the income and expenses you add, with a history of every transaction.",
    category: "Personal Project / Expense Tracker",
    role: "Developer",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    status: "Live",
    gallery: [],
    liveUrl: "https://cashflow-expense.vercel.app/",
    featured: false,
    published: true,
    motivation: [],
    approach: [],
    features: [
      "Running balance with income and expense totals",
      "Transaction history with a clear-all option",
      "Categories for each transaction",
      "USD, INR, EUR, GBP and JPY",
    ],
    contribution: [],
    outcome: [],
  },
];

export const collaborations: { name: string; summary: string; contributions: string[]; url?: string }[] = [
  {
    name: "IT Department Website",
    summary: "Website for the IT Department.",
    contributions: ["Collaborative website development"],
  },
  {
    name: "IEEE Student Branch Website",
    summary: "Campus site of the IEEE Student Branch.",
    contributions: [
      "Website updates",
      "Code auditing and bug identification",
      "Minor GitHub-related issue fixes",
      "Coordinating web development progress",
    ],
  },
  {
    name: "IEDC Website",
    summary: "Website of IEDC GEC Palakkad.",
    contributions: ["Developer in the website's development"],
  },
  {
    name: "µLearn Campus Website",
    summary: "Campus site of the µLearn community.",
    contributions: ["Website updates", "Fixing bugs and navigation issues", "Implementing additional features"],
  },
];

export const experienceCategories: { id: ExperienceCategory; title: string }[] = [
  { id: "community", title: "Open source and community leadership" },
  { id: "technical", title: "Technical leadership and development" },
  { id: "creative", title: "Event and creative contributions" },
];

export const experiences: Experience[] = [
  {
    id: "gdg",
    organization: "GDG on Campus GEC Palakkad",
    category: "community",
    startDate: "2026-11",
    endDate: null,
    order: 1,
    positions: [
      {
        title: "Open Source Lead",
        responsibilities: [
          "Creating awareness about open source",
          "Spreading open-source information through the Open Source Bytes initiative",
          "Connecting with open-source maintainers to conduct Meet the Maintainers sessions",
        ],
        skills: [],
      },
    ],
  },
  {
    id: "iedc",
    organization: "IEDC GEC Palakkad",
    category: "community",
    startDate: "2026-08",
    endDate: null,
    order: 2,
    positions: [
      {
        title: "Makers Web Lead",
        responsibilities: [
          "Conducted an HTML + CSS workshop",
          "Developer on the IEDC website",
          "Introduced students to vibecoding and AI-assisted development",
        ],
        skills: [],
      },
    ],
  },
  {
    id: "mulearn",
    organization: "µLearn GECSKP",
    category: "technical",
    startDate: "2026-03",
    endDate: null,
    order: 3,
    positions: [
      {
        title: "Tech Lead",
        responsibilities: ["Updated the µLearn Campus website", "Fixed bugs and navigation issues", "Added new website features"],
        skills: [],
      },
    ],
  },
  {
    id: "ieee",
    organization: "IEEE Student Branch GEC Palakkad",
    category: "technical",
    startDate: "2026-03",
    endDate: null,
    order: 4,
    positions: [
      {
        title: "Web Development Team",
        responsibilities: [
          "Updated the IEEE SB Campus website",
          "Audited the website redevelopment code for bugs",
          "Fixed minor GitHub-related issues",
          "Coordinated web development progress",
        ],
        skills: [],
      },
    ],
  },
  {
    id: "alankriti",
    organization: "Alankriti Arts Club",
    category: "technical",
    startDate: "2025",
    endDate: "2026",
    order: 5,
    positions: [{ title: "Tech Lead", responsibilities: [], skills: [] }],
  },
  {
    id: "invento",
    organization: "Invento",
    organizationNote: "College technical fest",
    category: "creative",
    startDate: "2025-10",
    endDate: "2026-03",
    order: 6,
    positions: [
      {
        title: "Documentation Volunteer",
        responsibilities: [
          "Prepared content for event posters, Instagram posts, reels, and promotional videos",
          "Proofread documentation",
          "Assigned content work and corrected syntactical issues",
        ],
        skills: ["Documentation", "85 WPM typing"],
      },
      {
        title: "Instagram Manager",
        responsibilities: [
          "Managed the Invento, Saptha, and GEC Palakkad social media pages",
          "Managed the timed release of promotional posts, posters, stories, and reels with properly documented captions and content",
          "Ensured grid post layouts, tags, collaborations, reshares, and artist credits",
        ],
        skills: ["Event Management", "Digital Marketing"],
      },
    ],
  },
];

export const publishedProjects = projects.filter((p) => p.published);
export const featuredProjects = publishedProjects.filter((p) => p.featured);

export const isPlaceholder = (text: string) => text.startsWith("[Add");
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";
export const visible = (items: string[]) => (showPlaceholders ? items : items.filter((i) => !isPlaceholder(i)));

const month = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
const formatDate = (value: string) => (value.length === 4 ? value : month.format(new Date(`${value}-01T00:00:00Z`)));
export const formatPeriod = (start: string, end: string | null) =>
  `${formatDate(start)} – ${end ? formatDate(end) : "Present"}`;
