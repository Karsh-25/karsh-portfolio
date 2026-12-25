import { UserRound, Layers, Briefcase, Sparkles } from "lucide-react";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Work from "../sections/Work";
import Hint from "../sections/Hint";
import Contact from "../sections/Contact";

/*
  Declarative section registry.
  Add, remove, reorder, disable, or swap any section here without touching App.js or Navbar.
*/
export const PORTFOLIO_SECTIONS = [
  {
    id: "about",
    label: "About",
    Icon: UserRound,
    showInNav: true,
    enabled: true,
    Component: About,
  },
  {
    id: "skills",
    label: "Skills",
    Icon: Layers,
    showInNav: true,
    enabled: true,
    Component: Skills,
  },
  {
    id: "work",
    label: "Work",
    Icon: Briefcase,
    showInNav: true,
    enabled: true,
    Component: Work,
  },
  {
    id: "hint",
    label: "Hint",
    Icon: Sparkles,
    showInNav: true,
    enabled: true,
    Component: Hint,
  },
  {
    id: "contact",
    label: "Contact",
    Icon: null,
    showInNav: false,
    enabled: true,
    Component: Contact,
  },
];
