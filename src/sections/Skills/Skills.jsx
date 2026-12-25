import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "../../components/common/Section";
import Reveal from "../../components/common/Reveal";
import { EASE } from "../../config/siteConfig";
import { LEVELS, SKILL_GROUPS } from "./skills.data";
import "./Skills.css";

function SkillsExplorer() {
  const [active, setActive] = useState(SKILL_GROUPS[0].id);
  const group = SKILL_GROUPS.find((g) => g.id === active);

  return (
    <div className="skills-wrap">
      <div className="skills-side">
        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = g.icon;
            const on = g.id === active;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={`skills-tab ${on ? "is-on" : ""}`}
                onClick={() => setActive(g.id)}
              >
                {on && (
                  <motion.span
                    layoutId="skills-tab-bg"
                    className="skills-tab-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="skills-tab-icon">
                  <Icon size={18} />
                </span>
                <span className="skills-tab-text">
                  <strong>{g.label}</strong>
                  <em>{g.skills.length} skills</em>
                </span>
                <span className="skills-tab-idx">0{i + 1}</span>
              </button>
            );
          })}
        </div>

        <div className="skills-legend">
          <span className="skills-legend-title">Proficiency</span>
          {[3, 2, 1].map((l) => (
            <div key={l} className="legend-item">
              <span className="legend-bar">
                <i style={{ width: `${LEVELS[l].fill * 100}%` }} />
              </span>
              <span>{LEVELS[l].label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-panel" role="tabpanel">
        <AnimatePresence mode="wait">
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <div className="skills-panel-head">
              <h3>{group.label}</h3>
              <p>{group.blurb}</p>
            </div>
            <ul className="skill-rows">
              {group.skills.map((s, i) => (
                <li key={s.name} className="skill-row">
                  <div className="skill-row-top">
                    <span className="skill-name">{s.name}</span>
                    <span className={`skill-level lv-${s.level}`}>{LEVELS[s.level].label}</span>
                  </div>
                  <div className="skill-bar">
                    <motion.span
                      className="skill-bar-fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: LEVELS[s.level].fill }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.95, delay: 0.1 + i * 0.06, ease: EASE }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title="What I bring."
      lede="A snapshot of the tools I work with, and how comfortable I am with each."
    >
      <Reveal>
        <SkillsExplorer />
      </Reveal>
    </Section>
  );
}
