/**
 * Single source of truth for all portfolio content.
 * Update values here to change the site — components consume this data.
 *
 * NOTE: Items marked `// ASSUMPTION` are placeholders not present in the
 * source resume. Replace them with real URLs before going live.
 */

export const site = {
  name: "Shivansh Bhardwaj",
  role: "Web Developer",
  title: "Shivansh Bhardwaj — Web Developer",
  description:
    "Web Developer building fast, reliable web applications with HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. B.Tech CSE graduate based in India.",
  // Update this to your deployed domain (used for canonical URLs, sitemap, OG).
  url: "https://portfolio-azure-three-xidqc3wdzy.vercel.app",
  location: "Mandi, Himachal Pradesh, India",
  email: "shivansh2633@gmail.com",
  phone: "+91 8580440330",
  linkedin: "https://www.linkedin.com/in/shivansh-bhardwaj-2a624b200/",
  github: "https://github.com/iamshivansh2002",
  // Place your PDF resume in /public to enable the download button.
  resume: "/Resume_Shivansh.pdf",
} as const;

export const hero = {
  badge: "Open to Frontend, Backend & Full Stack Developer roles",
  headline: "I build web apps that are fast, reliable, and easy to use.",
  subheadline:
    "Web Developer working across the stack with JavaScript, React, Node.js, Express, and MongoDB.",
} as const;

export const about = {
  paragraphs: [
    "I'm a Web Developer with hands-on experience building full-stack web applications using React, Node.js, Express, and MongoDB.",
    "I enjoy building clean, user-focused applications and have experience implementing authentication, REST APIs, state management, and responsive interfaces.",
    "I'm currently seeking opportunities as a Frontend, Backend, or Full Stack Developer.",
  ],
  highlights: [
    { label: "Graduated", value: "B.Tech CSE, 2023" },
    { label: "Focus", value: "Web Development (JS)" },
    { label: "Based in", value: "Himachal Pradesh, India" },
  ],
} as const;

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["JavaScript", "C++", "C", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    skills: ["React", "Redux Toolkit", "React Router", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "bcrypt"],
  },
  {
    category: "Databases & Tools",
    skills: ["MongoDB", "Git", "GitHub", "Postman", "VS Code"],
  },
  {
    category: "AI & LLMs (Familiar)",
    skills: [
      "LLM Fundamentals",
      "RAG Basics",
      "LangChain",
      "Embeddings",
      "Ollama",
      "Prompt Engineering",
    ],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  problem: string;
  highlights: string[];
  stack: string[];
  // ASSUMPTION: resume linked "[Link]" without URLs — update these.
  repo?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Quick Bytes — Food Delivery App",
    tagline: "React frontend with global cart state and offline handling",
    description:
      "A food delivery web app frontend built with React, focused on clean state management and a resilient user experience.",
    problem:
      "A shopping cart needs to be readable and updatable from many unrelated components without messy prop drilling — and the UI must stay usable on flaky connections.",
    highlights: [
      "Managed cart state in Redux Toolkit so any component can read or update it without prop drilling.",
      "Wrote a custom useOnline hook using native browser events to detect network drops and surface an offline message — no external library.",
      "Added shimmer loading skeletons during data fetches to avoid blank-screen flashes and improve perceived performance.",
    ],
    stack: ["React", "Redux Toolkit", "React Router v6", "CSS"],
    repo: "https://github.com/iamshivansh2002/QuickBytes",
    featured: true,
  },
  {
    name: "DevTinder — Developer Networking API",
    tagline: "Secure REST API with JWT auth and clean data modeling",
    description:
      "A backend REST API that lets developers sign up, manage profiles, send and accept connection requests, and browse other developers.",
    problem:
      "Connection-based platforms need secure auth on every protected route and a clean way to model request states without complex queries.",
    highlights: [
      "Implemented JWT-based auth stored in cookies, with middleware that verifies the token on every protected route.",
      "Modeled connection requests with three explicit states in MongoDB — pending, accepted, rejected — keeping queries clean and predictable.",
      "Secured credentials with bcrypt password hashing and structured the API around clear, RESTful endpoints.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt"],
    repo: "https://github.com/iamshivansh2002/devtinder",
    featured: true,
  },
  {
    name: "Company RAG Assistant",
    tagline: "A side project exploring how LLMs answer from real documents",
    description:
      "A learning project where employees can ask HR and policy questions in plain English and get answers sourced only from the company's own documents.",
    problem:
      "I wanted to understand how retrieval-augmented generation (RAG) works in practice — getting an LLM to answer from specific documents instead of guessing.",
    highlights: [
      "Chunks PDFs into vector embeddings, retrieves the most relevant chunks, and passes them to the Groq LLM so answers stay grounded in the source documents.",
      "Runs embeddings locally with Ollama instead of a paid API — no per-call cost or rate limits.",
      "Separated the document-processing pipeline from the chat logic, so new PDFs can be indexed without touching the application code.",
    ],
    stack: ["React", "Express.js", "LangChain", "Ollama", "Groq LLM"],
    repo: "https://github.com/iamshivansh2002/company-rag-assistant",
    featured: true,
  },
];

export type Certification = {
  name: string;
  issuer: string;
  // ASSUMPTION: resume had "[Verify]" links without URLs — update these.
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    url: "https://simpli-web.app.link/e/swaVSpEEt3b",
  },
  {
    name: "HTML, CSS, and JavaScript for Web Developers",
    issuer: "Coursera",
    url: "https://coursera.org/share/b221d1de5aee23f59bd54ea6b3abe220",
  },
  {
    name: "C for Everyone: Programming Fundamentals",
    issuer: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/6RKSDC454FRX",
  },
];

export const education = {
  school: "Chandigarh University",
  degree: "B.Tech, Computer Science & Engineering",
  year: "2023",
  cgpa: "7.34",
} as const;

export const growth = {
  intro:
    "I treat every project as a chance to go one layer deeper. A few areas I'm actively growing in:",
  items: [
    {
      title: "React Development",
      body: "Deepening my React skills — component structure, state management, and reusable patterns — to build more scalable and maintainable web applications.",
    },
    {
      title: "Full-Stack Fundamentals",
      body: "Connecting React frontends to Node and Express APIs with MongoDB — practicing authentication, REST design, and clean separation of concerns end to end.",
    },
    {
      title: "Exploring AI & LLMs",
      body: "Curious about how modern AI tools work under the hood — I built a small RAG project with LangChain and local embeddings to learn how LLMs answer from real data.",
    },
  ],
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#growth", label: "Growth" },
  { href: "#contact", label: "Contact" },
] as const;
