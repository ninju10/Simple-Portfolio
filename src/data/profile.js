import { Github, Linkedin, Facebook, Instagram } from "lucide-react";

export const profile = {
  name: "Nischal KC",
  githubUser: "ninju10",
  roles: ["Computer Engineering Student", "Software Developer", "AI, Cloud & Systems Explorer"],
  location: "Kathmandu, Nepal",
  email: "kcnischal255@gmail.com",
  education: "Computer Engineering student",
  intro:
    "CS student from Nepal crafting high-performance, visually striking digital experiences — one component at a time.",
  interests: ["Web development", "Machine learning", "Computer networking", "Docker & tooling"],
  learning: ["React ecosystem", "Cloud & DevOps", "Python for ML"],
  direction: "Open to collaborations & opportunities",
  photo: "/hero.jpg",
  aboutPhoto: "/aboutme.jpg",
};

export const socials = [
  { Icon: Github, href: "https://github.com/ninju10", label: "GitHub" },
  { Icon: Linkedin, href: "https://www.linkedin.com/in/nischal-kc-90917a317/", label: "LinkedIn" },
  { Icon: Facebook, href: "https://www.facebook.com/nischal.kc.7773", label: "Facebook" },
  { Icon: Instagram, href: "https://instagram.com/nischal_kc10", label: "Instagram" },
];

/* Journey milestones — each grounded in a real repo or the original portfolio timeline */
export const journey = [
  {
    id: "start",
    title: "Started Programming",
    year: "2023",
    blurb: "First lines of code — Python basics and simple console programs.",
    proof: ["Simple-info-for-vechile-Country-and-animals"],
    color: "var(--yellow)",
  },
  {
    id: "web",
    title: "Web Development",
    year: "2023–24",
    blurb: "HTML, CSS and JavaScript fundamentals; first pages shipped and hosted.",
    proof: ["Initial-web-learning-and-hoisting", "Webpage-design-learning"],
    color: "var(--cyan)",
  },
  {
    id: "python",
    title: "Python & Notebooks",
    year: "2024–25",
    blurb: "Going from basics to advanced Python inside Jupyter notebooks.",
    proof: ["Advanced-Python-"],
    color: "var(--green)",
  },
  {
    id: "network",
    title: "Computer Networking",
    year: "2025",
    blurb: "Networking commands and essentials, documented as a study repo.",
    proof: ["Computer-Networking"],
    color: "var(--blue)",
  },
  {
    id: "ml",
    title: "Machine Learning",
    year: "2026",
    blurb: "Built a used-car price prediction model from real-world features.",
    proof: ["Car-price-predictions"],
    color: "var(--purple)",
  },
  {
    id: "react",
    title: "React Development",
    year: "2026",
    blurb: "React 19 + Tailwind v4 + Framer Motion — this portfolio and Cosmara.",
    proof: ["Simple-Portfolio", "Cosmara"],
    color: "var(--pink)",
  },
  {
    id: "future",
    title: "Future Goals",
    year: "Next",
    blurb: "Cloud, DevOps and deeper full-stack work. Destination locked in.",
    proof: [],
    goal: true,
    color: "var(--orange)",
  },
];

/* Skill systems — honest labels, no fake percentages.
   levels: Core Skill · Building With · Comfortable · Learning · Exploring */
export const skillSystems = [
  {
    category: "Programming Languages",
    color: "var(--yellow)",
    items: [
      { name: "JavaScript", level: "Core Skill" },
      { name: "Python", level: "Building With" },
      { name: "HTML & CSS", level: "Core Skill" },
    ],
  },
  {
    category: "Frontend",
    color: "var(--cyan)",
    items: [
      { name: "React", level: "Building With" },
      { name: "Tailwind CSS", level: "Building With" },
      { name: "Framer Motion", level: "Comfortable" },
    ],
  },
  {
    category: "Backend",
    color: "var(--pink)",
    items: [
      { name: "Node.js", level: "Comfortable" },
      { name: "Django", level: "Learning" },
    ],
  },
  {
    category: "Databases",
    color: "var(--green)",
    items: [{ name: "MongoDB", level: "Learning" }],
  },
  {
    category: "Tools",
    color: "var(--blue)",
    items: [
      { name: "Git & GitHub", level: "Building With" },
      { name: "Jupyter", level: "Comfortable" },
      { name: "Figma", level: "Exploring" },
    ],
  },
  {
    category: "DevOps & Cloud",
    color: "var(--orange)",
    items: [
      { name: "Docker", level: "Learning" },
      { name: "Vercel hosting", level: "Comfortable" },
    ],
  },
  {
    category: "Currently Learning",
    color: "var(--purple)",
    items: [
      { name: "Machine Learning", level: "Learning" },
      { name: "Computer Networking", level: "Learning" },
      { name: "Cloud & DevOps", level: "Exploring" },
    ],
  },
];
