import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../../../chatbot/portfolioData";
import { EASE } from "../../../config/siteConfig";
import { platformOf, slugify } from "../../../utils/formatters";

const SORTED_PROJECTS = [...projects].sort((a, b) => Number(a.year) - Number(b.year));

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div className="tl-wrap">
      <span className="tl-caption">Release timeline</span>
      <div className="tl" ref={ref}>
        <div className="tl-track">
          <motion.span
            className="tl-fill"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.7, ease: EASE }}
          />
        </div>
        {SORTED_PROJECTS.map((p, i) => (
          <motion.a
            key={p.title}
            href={`#work-${slugify(p.title)}`}
            className="tl-item"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.22 }}
          >
            <span className="tl-dot" />
            <span className="tl-year">{p.year}</span>
            <span className="tl-title">{p.title}</span>
            <span className="tl-plat">{platformOf(p.link)}</span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
