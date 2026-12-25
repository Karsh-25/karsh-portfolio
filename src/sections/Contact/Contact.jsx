import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import Section from "../../components/common/Section";
import Reveal from "../../components/common/Reveal";
import CopyEmail from "./components/CopyEmail";
import { EMAIL, EXTERNAL_LINKS, SOCIAL_LINKS } from "../../config/siteConfig";
import "./Contact.css";

export default function Contact() {
  return (
    <Section id="contact" index="05" label="Contact" title="Let’s build something together.">
      <div className="contact-grid">
        <Reveal>
          <div className="contact-main">
            <p className="contact-blurb">
              Got an idea, a role, or just a good story? I’d love to hear it.
            </p>
            <a className="big-mail" href={`mailto:${EMAIL}`}>
              <span>{EMAIL}</span>
              <ArrowUpRight size={28} />
            </a>
            <div className="contact-actions">
              <CopyEmail />
              <a
                className="btn btn-ghost"
                href={EXTERNAL_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} /> Résumé
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="contact-side">
            <span className="status-pill">
              <i className="status-dot" />
              Open to freelance &amp; collaborations
            </span>
            <ul className="social-list">
              {SOCIAL_LINKS.filter((s) => s.url).map(({ label, handle, url, Icon }) => (
                <li key={label}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <span className="social-icon">
                      <Icon size={17} />
                    </span>
                    <span className="social-text">
                      <strong>{label}</strong>
                      <em>{handle}</em>
                    </span>
                    <ArrowUpRight size={16} className="social-arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
