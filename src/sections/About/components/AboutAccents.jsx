import React from "react";

export function BoxBotMascot() {
  return (
    <svg
      className="about-mascot"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M52 14L57 10M55 21L60 20M12 15L8 12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M32 7V14" stroke="#0b0d12" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="6" r="3" fill="#ff9526" stroke="#0b0d12" strokeWidth="2.2" />
      <path
        d="M19 30L12 24M45 30L52 25"
        stroke="#0b0d12"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="19"
        y="14"
        width="26"
        height="21"
        rx="5"
        fill="#f6f7fb"
        stroke="#0b0d12"
        strokeWidth="2.6"
      />
      <rect
        x="23"
        y="18"
        width="18"
        height="13"
        rx="2.5"
        fill="#1e88ff"
        stroke="#0b0d12"
        strokeWidth="2"
      />
      <circle cx="28.5" cy="23.5" r="1.6" fill="#ffffff" />
      <circle cx="35.5" cy="23.5" r="1.6" fill="#ffffff" />
      <path
        d="M28.5 27.2C30.2 29 33.8 29 35.5 27.2"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M15 38L32 33L49 38L45 55L32 59L19 55L15 38Z"
        fill="#ff9526"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 43L49 38L45 55L32 59V43Z"
        fill="#ff5ca8"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M15 38L32 43V59L19 55L15 38Z"
        fill="#ff9526"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayCubeMark() {
  return (
    <svg
      className="about-play-cube"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 3L32 11V25L18 33L4 25V11L18 3Z"
        fill="#ffd43b"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M4 11L18 19V33L4 25V11Z"
        fill="#1e88ff"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path
        d="M32 11L18 19V33L32 25V11Z"
        fill="#ff5ca8"
        stroke="#0b0d12"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CardIcon({ id }) {
  switch (id) {
    case "unity":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 6L40 15V33L24 42L8 33V15L24 6Z"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M24 24L40 15M24 24L8 15M24 24V42"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 13V19M14.5 29.5L19.5 26.5M33.5 29.5L28.5 26.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "ai-tools":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="10"
            y="13"
            width="28"
            height="23"
            rx="6"
            stroke="currentColor"
            strokeWidth="3.2"
          />
          <path
            d="M24 6V13M18.5 23H18.55M29.5 23H29.55M18 30C20.4 32 27.6 32 30 30"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M5.5 21.5V27.5M42.5 21.5V27.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "data-science":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="11.5" cy="34.5" r="4.5" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="24" cy="18.5" r="4.5" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="36.5" cy="28.5" r="4.5" stroke="currentColor" strokeWidth="3.2" />
          <circle cx="36.5" cy="11.5" r="4.5" stroke="currentColor" strokeWidth="3.2" />
          <path
            d="M14.5 31L21 22M27.5 21.3L33 25.7M27.8 16L32.4 13.4"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="14"
            width="36"
            height="21"
            rx="10.5"
            stroke="currentColor"
            strokeWidth="3.2"
          />
          <path
            d="M17 20.5V28.5M13 24.5H21"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="30.5" cy="22.5" r="2" fill="currentColor" />
          <circle cx="35" cy="26.5" r="2" fill="currentColor" />
        </svg>
      );
  }
}
