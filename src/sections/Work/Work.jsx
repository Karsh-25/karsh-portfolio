import React from "react";
import Section from "../../components/common/Section";
import Timeline from "./components/Timeline";
import WorkRow from "./components/WorkRow";
import { projects } from "../../chatbot/portfolioData";
import "./Work.css";

export default function Work() {
  return (
    <Section
      id="work"
      index="03"
      label="Developed Games"
      title="Selected work."
      lede="Games I’ve designed, built and published — each one live and playable."
    >
      <Timeline />
      <div className="work-list">
        {projects.map((p, i) => (
          <WorkRow key={p.title} p={p} i={i} total={projects.length} />
        ))}
      </div>
    </Section>
  );
}
