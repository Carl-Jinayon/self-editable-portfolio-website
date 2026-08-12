export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export const moveItem = (arr, from, to) => {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
};

export const removeAt = (arr, i) => arr.filter((_, j) => j !== i);

export const TOOLTIP = "sample";

export const DEFAULT_DATA = {
  hero: {
    name: "Alex Nova",
    title: "Full-Stack Developer & UI Engineer",
    tagline:
      "I design and build fast, beautiful web experiences — from first pixel to production deploy.",
    avatar: "",
    location: "San Francisco, CA",
    available: "Open to work",
  },
  about: {
    bio:
      "I'm a developer who lives where design meets engineering. Over the past 8 years I've shipped products used by millions — dashboards, design systems and real-time apps. I care about performance, accessibility and interfaces that feel alive.\n\nWhen I'm not coding, I write about web performance, mentor junior devs, and tinker with self-hosted AI models.",
    stats: [
      { id: uid(), value: "8+", label: "Years experience" },
      { id: uid(), value: "42", label: "Projects shipped" },
      { id: uid(), value: "12", label: "Open-source repos" },
      { id: uid(), value: "∞", label: "Cups of coffee" },
    ],
  },
  social: [
    { id: uid(), label: "GitHub", url: "https://github.com/alexnova" },
    { id: uid(), label: "LinkedIn", url: "https://linkedin.com/in/alexnova" },
    { id: uid(), label: "X", url: "https://x.com/alexnova" },
    { id: uid(), label: "Email", url: "mailto:hello@alexnova.dev" },
  ],
  skills: [
    {
      id: uid(),
      name: "Frontend",
      items: [
        { id: uid(), name: "React", level: 95 },
        { id: uid(), name: "TypeScript", level: 90 },
        { id: uid(), name: "CSS / Tailwind", level: 92 },
        { id: uid(), name: "Vite", level: 85 },
      ],
    },
    {
      id: uid(),
      name: "Backend",
      items: [
        { id: uid(), name: "Node.js", level: 88 },
        { id: uid(), name: "PostgreSQL", level: 80 },
        { id: uid(), name: "GraphQL", level: 78 },
      ],
    },
    {
      id: uid(),
      name: "DevOps & Tools",
      items: [
        { id: uid(), name: "Docker", level: 82 },
        { id: uid(), name: "AWS", level: 76 },
        { id: uid(), name: "CI / CD", level: 85 },
      ],
    },
  ],
  experience: [
    {
      id: uid(),
      role: "Senior Frontend Engineer",
      company: "Lumina Labs",
      period: "2022 — Present",
      summary:
        "Leading the design system used across 6 product teams. Cut initial bundle size by 45% and built a real-time collaboration engine used by 2M+ users.",
      tech: ["React", "TypeScript", "WebRTC", "Design Systems"],
    },
    {
      id: uid(),
      role: "Full-Stack Developer",
      company: "Nebula Cloud",
      period: "2019 — 2022",
      summary:
        "Built customer-facing dashboards and billing pipelines on a Node.js microservice platform handling 4M events/day.",
      tech: ["Node.js", "PostgreSQL", "Kubernetes", "GraphQL"],
    },
    {
      id: uid(),
      role: "UI Engineer",
      company: "Pixel Forge Studio",
      period: "2017 — 2019",
      summary:
        "Crafted award-winning marketing sites and interactive product demos for startup clients.",
      tech: ["JavaScript", "Sass", "GSAP", "Three.js"],
    },
  ],
  education: [
    {
      id: uid(),
      degree: "M.Sc. Computer Science",
      school: "State University of Technology",
      period: "2015 — 2017",
      summary:
        "Focus on distributed systems and human-computer interaction. Thesis on real-time collaborative editors.",
    },
    {
      id: uid(),
      degree: "B.Sc. Software Engineering",
      school: "Northern Polytechnic",
      period: "2011 — 2015",
      summary:
        "Graduated with honors. Led the engineering student society and built a campus course-scheduler tool.",
    },
  ],
  projects: [
    {
      id: uid(),
      name: "Aurora UI",
      description:
        "Open-source React component library with 4k+ GitHub stars. Dark-mode first, tree-shakeable, and fully typed.",
      tags: ["React", "Design System", "OSS"],
      link: "https://github.com/alexnova/aurora-ui",
    },
    {
      id: uid(),
      name: "Pulseboard",
      description:
        "Real-time analytics dashboard streaming 10k events/sec with live charts and alerting.",
      tags: ["TypeScript", "WebSockets", "PostgreSQL"],
      link: "https://pulseboard.example.com",
    },
    {
      id: uid(),
      name: "Nebula CMS",
      description:
        "Headless, GPT-assisted content editor that drafts, revises and publishes docs from natural language.",
      tags: ["Next.js", "OpenAI API", "Vercel"],
      link: "https://nebula-cms.example.com",
    },
    {
      id: uid(),
      name: "GlowMetrics",
      description:
        "Lighthouse-score tracker with budget alerts and historical trend graphs, deployed for 200+ teams.",
      tags: ["Node.js", "Playwright", "Redis"],
      link: "https://glowmetrics.example.com",
    },
  ],
  contact: {
    email: "hello@alexnova.dev",
    phone: "+1 (555) 013-2480",
    location: "San Francisco, CA, USA",
    note: "I usually reply within 24 hours. No recruiters, no agencies — unless your project is genuinely interesting.",
  },
  sections: ["hero", "about", "skills", "experience", "education", "projects", "social", "contact"],
  hiddenSections: [],
};