import React, { useState, useEffect, useRef, useCallback } from "react";
import ObjectiveCard from "./ObjectiveCard";

const PEEL_MS = 230;
const LOCK_MS = 520;

export default function ObjectiveDeck({ cards, isUnfolded, onEnsureUnfolded }) {
  const peelTimerRef = useRef(null);
  const lockTimerRef = useRef(null);
  const touchStartXRef = useRef(null);

  const [order, setOrder] = useState(() => cards.map((c) => c.id));
  const [peelingId, setPeelingId] = useState(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    return () => {
      if (peelTimerRef.current) clearTimeout(peelTimerRef.current);
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  const cycleToTarget = useCallback(
    (targetId) => {
      if (isBusy) return;
      const currentFrontId = order[0];
      if (!targetId || targetId === currentFrontId) return;

      if (!isUnfolded && onEnsureUnfolded) onEnsureUnfolded();

      setIsBusy(true);
      setPeelingId(currentFrontId);

      peelTimerRef.current = setTimeout(() => {
        setOrder((prev) => {
          const rest = prev.filter((id) => id !== targetId && id !== currentFrontId);
          return [targetId, ...rest, currentFrontId];
        });
        setPeelingId(null);
      }, PEEL_MS);

      lockTimerRef.current = setTimeout(() => {
        setIsBusy(false);
      }, LOCK_MS);
    },
    [isBusy, order, isUnfolded, onEnsureUnfolded]
  );

  const handleNext = useCallback(() => {
    if (order.length < 2) return;
    cycleToTarget(order[1]);
  }, [order, cycleToTarget]);

  const handlePrev = useCallback(() => {
    if (order.length < 2) return;
    cycleToTarget(order[order.length - 1]);
  }, [order, cycleToTarget]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      }
    },
    [handleNext, handlePrev]
  );

  const handleTouchStart = useCallback((e) => {
    touchStartXRef.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      if (touchStartXRef.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
      touchStartXRef.current = null;

      if (Math.abs(deltaX) > 40) {
        if (deltaX < 0) handleNext();
        else handlePrev();
      }
    },
    [handleNext, handlePrev]
  );

  return (
    <div className="about-redesign__stage-wrap">
      <div
        className={`about-redesign__deck ${isUnfolded ? "is-unfolded" : "is-stacked"}`}
        role="region"
        aria-label="Interactive objective cards"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {cards.map((card, originalIdx) => {
          const stackPos = order.indexOf(card.id);
          return (
            <ObjectiveCard
              key={card.id}
              card={card}
              cardNumber={originalIdx + 1}
              total={cards.length}
              stackPos={stackPos}
              isFront={stackPos === 0}
              isPeeling={peelingId === card.id}
              onSelect={cycleToTarget}
              onNext={handleNext}
            />
          );
        })}
      </div>
    </div>
  );
}
