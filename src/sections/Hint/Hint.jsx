import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, KeyRound, Zap, ShieldCheck } from "lucide-react";
import Section from "../../components/common/Section";
import Reveal from "../../components/common/Reveal";
import { EASE, EXTERNAL_LINKS } from "../../config/siteConfig";
import { HINT_STEPS } from "./hint.data";
import "./Hint.css";

export default function Hint() {
  return (
    <Section id="hint" index="04" label="Product" title="A product, not a side project.">
      <Reveal>
        <div className="hint-panel">
          <div className="hint-grid">
            <div className="hint-info">
              <p className="hint-eyebrow">Windows App &middot; Live Now</p>
              <h3 className="hint-heading">HINT — ask AI without leaving your screen.</h3>
              <p className="hint-text">
                A floating ChatGPT overlay for Windows. One hotkey opens it, one hotkey hides it —
                built so asking for help never means breaking focus or switching windows.
              </p>

              <ul className="hint-features">
                <li>
                  <Zap size={16} />
                  <span>No API key, no monthly bill — just your own ChatGPT account</span>
                </li>
                <li>
                  <KeyRound size={16} />
                  <span>Every action has a hotkey, and every hotkey can be remapped</span>
                </li>
                <li>
                  <ShieldCheck size={16} />
                  <span>Screenshots and chats stay on your PC and in your own account</span>
                </li>
              </ul>

              <div className="hint-cta-row">
                <span className="price-pill">&#8377;49 &middot; one-time</span>
                <a
                  className="hint-cta"
                  href={EXTERNAL_LINKS.hint}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit hintly.in <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <a
              className="hint-showcase"
              href={EXTERNAL_LINKS.hint}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open hintly.in"
            >
              <motion.div
                className="hint-mock-card"
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="hint-mock-top">
                  <span>
                    <i className="hint-mock-dot" />
                    HINT
                  </span>
                  <span className="hint-mock-key">F4</span>
                </div>
                <div className="hint-mock-body">Press the button to see HINT answer.</div>
                <div className="hint-mock-footer">
                  <span className="hint-mock-btn primary">Give me a hint</span>
                  <span className="hint-mock-btn">Start over</span>
                </div>
              </motion.div>
              <span className="hint-showcase-tag">
                hintly.in <ExternalLink size={12} />
              </span>
            </a>
          </div>

          <div className="hint-flow">
            {HINT_STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                className="hint-step"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.18 }}
              >
                <div className="hint-step-top">
                  <span className="hint-step-num">{s.n}</span>
                  {i < HINT_STEPS.length - 1 && (
                    <motion.span
                      className="hint-step-line"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.25 }}
                    />
                  )}
                </div>
                <h5>{s.t}</h5>
                <p>{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
