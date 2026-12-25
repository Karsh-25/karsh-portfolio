import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { ABOUT_COPY, OBJECTIVE_CARDS } from "./about.data";
import { BoxBotMascot } from "./components/AboutAccents";
import IsometricTilesBg from "./components/IsometricTilesBg";
import ObjectiveDeck from "./components/ObjectiveDeck";
import "./About.css";

const TYPING_DURATION_MS = 4200;

/* Build flat segment metadata once so bold spans render cleanly while typing */
function buildParagraphSegments(paragraphs) {
  return paragraphs.map((p) => {
    const parts = [];
    if (p.before) parts.push({ text: p.before, bold: false });
    if (p.strong) parts.push({ text: p.strong, bold: true });
    if (p.after) parts.push({ text: p.after, bold: false });
    const fullText = parts.map((seg) => seg.text).join("");
    return { parts, length: fullText.length };
  });
}

function renderSlicedParagraph(parts, visibleChars) {
  let remaining = visibleChars;
  return parts.map((seg, i) => {
    if (remaining <= 0) return null;
    const slice = seg.text.slice(0, remaining);
    remaining -= slice.length;
    return seg.bold ? <strong key={i}>{slice}</strong> : <React.Fragment key={i}>{slice}</React.Fragment>;
  });
}

export default function About() {
  const sectionRef = useRef(null);
  const [isUnfolded, setIsUnfolded] = useState(false);
  const [hasStartedTyping, setHasStartedTyping] = useState(false);

  const paragraphData = useMemo(
    () => buildParagraphSegments(ABOUT_COPY.paragraphs),
    []
  );
  const totalChars = useMemo(
    () => paragraphData.reduce((sum, p) => sum + p.length, 0),
    [paragraphData]
  );

  const [typedCount, setTypedCount] = useState(0);

  // Unfold when About is centered (~90% of its height in the viewport's middle band);
  // fold when scrolling away upward or downward so both motions are clearly visible.
  const updateFoldState = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;

    const visibleTop = Math.max(rect.top, 0);
    const visibleBottom = Math.min(rect.bottom, vh);
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
    const sectionHeight = Math.max(1, rect.height);
    const coverage = visibleHeight / Math.min(sectionHeight, vh);

    const sectionCenter = rect.top + rect.height / 2;
    const viewportCenter = vh / 2;
    const centerDelta = Math.abs(sectionCenter - viewportCenter);
    const centerTolerance = vh * 0.34;

    const shouldUnfold = coverage >= 0.88 && centerDelta <= centerTolerance;
    setIsUnfolded((prev) => (prev === shouldUnfold ? prev : shouldUnfold));

    if (coverage >= 0.35) {
      setHasStartedTyping(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsUnfolded(true);
      setHasStartedTyping(true);
      setTypedCount(totalChars);
      return undefined;
    }

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateFoldState();
      });
    };

    updateFoldState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [updateFoldState, totalChars]);

  // Run typing animation driven by elapsed time so it finishes in ~2.2s regardless of timer clamping
  useEffect(() => {
    if (!hasStartedTyping || typedCount >= totalChars) return undefined;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / TYPING_DURATION_MS);
      const nextCount = Math.round(progress * totalChars);
      setTypedCount(nextCount);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasStartedTyping, totalChars]);

  // Compute per-paragraph visible character counts
  let cursorRemaining = typedCount;
  let activeCursorPara = paragraphData.length - 1;
  const paraVisibleCounts = paragraphData.map((p, idx) => {
    const count = Math.max(0, Math.min(p.length, cursorRemaining));
    if (cursorRemaining >= 0 && cursorRemaining < p.length) {
      activeCursorPara = idx;
    }
    cursorRemaining -= p.length;
    return count;
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section about-redesign"
      aria-labelledby="about-redesign-heading"
    >
      <IsometricTilesBg />

      <div className="section-inner about-redesign__inner">
        <div className="about-redesign__grid">
          <div className="about-redesign__copy">
            <div className="about-redesign__badge-row">
              <span className="about-redesign__pill">{ABOUT_COPY.badge}</span>
              <BoxBotMascot />
            </div>

            <h2 id="about-redesign-heading" className="about-redesign__title">
              {ABOUT_COPY.headingLines[0]}
              <br />
              {ABOUT_COPY.headingLines[1]}
            </h2>

            {/* Ghost layer reserves exact final height so typing never shifts the layout */}
            <div className="about-redesign__bio-slot">
              <div className="about-redesign__bio about-redesign__bio-ghost" aria-hidden="true">
                {ABOUT_COPY.paragraphs.map((p, idx) => (
                  <p key={idx}>
                    {p.before}
                    {p.strong && <strong>{p.strong}</strong>}
                    {p.after}
                  </p>
                ))}
              </div>

              <div className="about-redesign__bio about-redesign__bio-typed">
                {paragraphData.map((p, idx) => {
                  const visible = paraVisibleCounts[idx];
                  const showCursor =
                    hasStartedTyping &&
                    typedCount < totalChars &&
                    activeCursorPara === idx;
                  if (visible === 0 && !showCursor) return null;

                  return (
                    <p key={idx}>
                      {renderSlicedParagraph(p.parts, visible)}
                      {showCursor && (
                        <span className="about-typing-cursor" aria-hidden="true" />
                      )}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>

          <ObjectiveDeck
            cards={OBJECTIVE_CARDS}
            isUnfolded={isUnfolded}
            onEnsureUnfolded={() => setIsUnfolded(true)}
          />
        </div>
      </div>
    </section>
  );
}
