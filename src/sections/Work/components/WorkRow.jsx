import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../../../components/common/Reveal";
import ParallaxImage from "./ParallaxImage";
import { platformOf, slugify } from "../../../utils/formatters";

export default function WorkRow({ p, i, total }) {
  const platform = platformOf(p.link);
  return (
    <Reveal>
      <article
        id={`work-${slugify(p.title)}`}
        className={`work-row ${i % 2 ? "is-flip" : ""}`}
        data-testid={`project-card-${i}`}
      >
        <a
          className="work-media"
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${p.title} on ${platform}`}
        >
          <ParallaxImage src={p.img} alt={p.title} />
          <span className="work-badge">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </a>

        <div className="work-info">
          <div className="work-meta">
            <span>{p.year}</span>
            <i />
            <span>{platform}</span>
          </div>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <a className="work-link" href={p.link} target="_blank" rel="noopener noreferrer">
            Open on {platform} <ArrowUpRight size={16} />
          </a>
        </div>
      </article>
    </Reveal>
  );
}
