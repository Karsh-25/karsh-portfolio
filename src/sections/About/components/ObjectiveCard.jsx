import React from "react";
import { CardIcon } from "./AboutAccents";

export default function ObjectiveCard({
  card,
  cardNumber,
  total,
  stackPos,
  isFront,
  isPeeling,
  onSelect,
  onNext,
}) {
  return (
    <article
      className={[
        "about-card",
        `about-card--${card.theme}`,
        `about-card--pos-${stackPos}`,
        isFront ? "is-active" : "",
        isPeeling ? "is-peeling" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden={!isFront}
      onClick={() => {
        if (isFront) onNext();
        else onSelect(card.id);
      }}
    >
      <button
        type="button"
        className={`about-card__tab about-card__tab--slot-${stackPos}`}
        tabIndex={isFront ? -1 : 0}
        aria-label={`Show ${card.title} card`}
        onClick={(e) => {
          e.stopPropagation();
          if (!isFront) onSelect(card.id);
        }}
      >
        <span>{card.tabLabel}</span>
      </button>

      <div className="about-card__body">
        <div className="about-card__icon">
          <CardIcon id={card.id} />
        </div>

        <div className="about-card__content">
          <h3 className="about-card__heading">{card.title}</h3>
          <p className="about-card__subtitle">{card.subtitle}</p>
          <p className="about-card__detail">{card.detail}</p>

          <ul className="about-card__tags" aria-label="Highlights">
            {card.tags.map((tag) => (
              <li key={tag} className="about-card__tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-card__footer">
          <span className="about-card__counter">
            {String(cardNumber).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            className="about-card__next-btn"
            aria-label="Next objective card"
            tabIndex={isFront ? 0 : -1}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
