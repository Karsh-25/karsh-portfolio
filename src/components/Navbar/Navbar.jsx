import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sun, Moon } from "lucide-react";
import { BRAND } from "../../config/siteConfig";
import { PORTFOLIO_SECTIONS } from "../../config/sections";
import { useScrollNav } from "../../hooks/shared/useScrollNav";
import "./Navbar.css";

export default function Navbar({ darkMode, onToggleTheme }) {
  const navItems = useMemo(
    () => PORTFOLIO_SECTIONS.filter((s) => s.enabled && s.showInNav),
    []
  );
  const trackedIds = useMemo(
    () => PORTFOLIO_SECTIONS.filter((s) => s.enabled).map((s) => s.id),
    []
  );

  const { scrolled, navHidden, activeId } = useScrollNav(trackedIds, "contact");

  return (
    <nav
      className={`nav ${scrolled ? "nav-solid" : ""} ${navHidden ? "nav-away" : ""}`}
      aria-label="Primary"
    >
      <div className="nav-glass">
        <a className="brand" href="#top" data-testid="nav-brand">
          <span className="brand-mark">{BRAND.mark}</span>
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <div className="nav-links">
          {navItems.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeId === id ? "is-active" : ""}`}
              aria-label={label}
              aria-current={activeId === id ? "true" : undefined}
            >
              {activeId === id && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="nav-link-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              {Icon && (
                <Icon size={15} strokeWidth={1.9} className="nav-link-icon" aria-hidden="true" />
              )}
              <span className="nav-link-label">{label}</span>
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            data-testid="theme-toggle-button"
          >
            <span className="theme-toggle-track">
              <span className="theme-toggle-thumb">
                {darkMode ? <Moon size={12} /> : <Sun size={12} />}
              </span>
            </span>
          </button>

          <a href="#contact" className="nav-cta">
            <span>Let’s talk</span> <ArrowUpRight size={14} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </nav>
  );
}
