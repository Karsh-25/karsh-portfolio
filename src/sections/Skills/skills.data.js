import { Code2, Gamepad2, Sparkles } from "lucide-react";

/* Proficiency: 3 = daily driver, 2 = comfortable, 1 = exploring */
export const LEVELS = {
  3: { label: "Daily driver", fill: 1 },
  2: { label: "Comfortable", fill: 0.66 },
  1: { label: "Exploring", fill: 0.33 },
};

export const SKILL_GROUPS = [
  {
    id: "code",
    label: "Programming",
    icon: Code2,
    blurb: "Languages and frameworks I build with.",
    skills: [
      { name: "C#", level: 3 },
      { name: "Python", level: 3 },
      { name: "React", level: 3 },
      { name: "HTML", level: 3 },
      { name: "CSS", level: 3 },
      { name: "C++", level: 2 },
      { name: "SQL", level: 2 },
      { name: "Web Scraping", level: 2 },
    ],
  },
  {
    id: "game",
    label: "Game & Creative Dev",
    icon: Gamepad2,
    blurb: "Where gameplay and design meet.",
    skills: [
      { name: "Unity (2D & 3D)", level: 3 },
      { name: "Gameplay Systems", level: 3 },
      { name: "Game Loops", level: 3 },
      { name: "UI/UX Design", level: 2 },
      { name: "Blender", level: 1 },
    ],
  },
  {
    id: "tools",
    label: "Tools & AI",
    icon: Sparkles,
    blurb: "What powers my workflow and ideas.",
    skills: [
      { name: "GitHub", level: 3 },
      { name: "VS Code", level: 3 },
      { name: "Figma", level: 2 },
      { name: "Framer", level: 2 },
      { name: "AI Agents", level: 2 },
      { name: "RAG", level: 1 },
      { name: "SEO", level: 1 },
    ],
  },
];
