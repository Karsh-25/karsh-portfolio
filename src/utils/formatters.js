export const platformOf = (url = "") =>
  url.includes("play.google") ? "Google Play" : url.includes("itch.io") ? "itch.io" : "Web";

export const slugify = (s = "") =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
