import { Github, Linkedin, Instagram, X } from "lucide-react";

export const EMAIL = "pushkarmishra2525@gmail.com";

export const BRAND = {
  mark: "PM",
  name: "Pushkar Mishra",
  wordmark: "PUSHKAR",
  tagline: "Designer · Developer · Dream Architect",
  footerNote: "Crafted with care — web-slung across the multiverse.",
};

export const EXTERNAL_LINKS = {
  hint: "https://hintly.in",
  resume: (process.env.PUBLIC_URL || "") + "/resume.pdf",
};

/*
  Socials: any entry with an empty `url` is hidden automatically, so the
  page never shows dead "#" links. Paste your real URLs in to reveal them.
*/
export const SOCIAL_LINKS = [
  { label: "GitHub", handle: "@Karsh-25", url: "https://github.com/Karsh-25", Icon: Github },
  { label: "LinkedIn", handle: "Connect", url: "", Icon: Linkedin },
  { label: "Instagram", handle: "Follow", url: "", Icon: Instagram },
  { label: "X", handle: "Follow", url: "", Icon: X },
];

export const EASE = [0.22, 1, 0.36, 1];

export const FEATURES = {
  chatbot: true,
  globe: true,
};
