import React from "react";
import { BRAND, EMAIL, EXTERNAL_LINKS, SOCIAL_LINKS } from "../../config/siteConfig";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <nav className="footer-links" aria-label="Footer">
          <a href={`mailto:${EMAIL}`}>Email</a>
          {SOCIAL_LINKS.filter((s) => s.url).map(({ label, url }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          <a href={EXTERNAL_LINKS.resume} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
          <a href={EXTERNAL_LINKS.hint} target="_blank" rel="noopener noreferrer">
            HINT
          </a>
        </nav>

        <div className="footer-wordmark" aria-hidden="true">
          {BRAND.wordmark}
        </div>

        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {BRAND.name}
          </span>
          <span>{BRAND.footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
