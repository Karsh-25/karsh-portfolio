import React from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { EASE } from "../../config/siteConfig";
import "./Section.css";

export default function Section({ id, index, label, title, lede, className = "", children }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-inner">
        <header className="sec-head">
          <Reveal>
            <div className="sec-eyebrow">
              <span className="sec-num">{index}</span>
              <span className="sec-label">{label}</span>
              <motion.span
                className="sec-rule"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 1 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="sec-title">{title}</h2>
          </Reveal>
          {lede && (
            <Reveal delay={0.12}>
              <p className="sec-lede">{lede}</p>
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
