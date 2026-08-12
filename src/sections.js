import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Projects from "./components/sections/Projects";
import Social from "./components/sections/Social";
import Contact from "./components/sections/Contact";

export const SECTION_META = [
  { key: "hero", label: "Hero", component: Hero },
  { key: "about", label: "About", component: About },
  { key: "skills", label: "Skills", component: Skills },
  { key: "experience", label: "Experience", component: Experience },
  { key: "education", label: "Education", component: Education },
  { key: "projects", label: "Projects", component: Projects },
  { key: "social", label: "Social", component: Social },
  { key: "contact", label: "Contact", component: Contact },
];

export const META_BY_KEY = Object.fromEntries(SECTION_META.map((m) => [m.key, m]));