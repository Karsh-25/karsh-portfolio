import React from "react";
import "./styles/tokens.css";
import "./styles/globals.css";
import "./styles/animations.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot/ChatBot";
import Hero from "./sections/Hero";
import EarthJourney from "./sections/Globe";

import { useTheme } from "./hooks/shared/useTheme";
import { FEATURES } from "./config/siteConfig";
import { PORTFOLIO_SECTIONS } from "./config/sections";

export default function App() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div className={`portfolio ${darkMode ? "dark" : "light"}`}>
      {FEATURES.chatbot && <ChatBot darkMode={darkMode} />}

      <Navbar darkMode={darkMode} onToggleTheme={toggleTheme} />

      <Hero darkMode={darkMode} />

      {FEATURES.globe && <EarthJourney />}

      <main className={`content ${darkMode ? "dark-theme" : "light-theme"}`}>
        <div className="content-fade" aria-hidden="true" />

        <div className="ambient" aria-hidden="true">
          <span className="orb orb-a" />
          <span className="orb orb-b" />
          <span className="orb orb-c" />
        </div>

        {PORTFOLIO_SECTIONS.filter((s) => s.enabled).map(({ id, Component }) => (
          <Component key={id} />
        ))}

        <Footer />
      </main>
    </div>
  );
}
