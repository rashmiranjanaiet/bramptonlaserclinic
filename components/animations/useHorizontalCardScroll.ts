"use client";

import { useCallback, useEffect, useRef } from "react";

export default function useHorizontalCardScroll() {
  const rail = useRef<HTMLDivElement>(null);
  const move = useCallback((direction: number) => {
    const track = rail.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const next = (Math.round(track.scrollLeft / step) + direction) * step;
    track.scrollTo({
      left: Math.max(0, Math.min(next, track.scrollWidth - track.clientWidth)),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = rail.current;
    const imageFrame = track?.querySelector("[data-scroll-card-image]");
    if (!track || !imageFrame) return;

    const header = document.querySelector("header");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let lastMove = -Infinity;

    const isPhotoCentered = () => {
      const viewportTop = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const viewportHeight = window.innerHeight - viewportTop;
      const frame = imageFrame.getBoundingClientRect();
      const frameCenter = frame.top + frame.height / 2;
      const viewportCenter = viewportTop + viewportHeight / 2;
      const centerTolerance = Math.min(110, viewportHeight / 6);
      const fullyVisible = frame.top >= viewportTop && frame.bottom <= window.innerHeight;
      return Math.abs(frameCenter - viewportCenter) <= centerTolerance
        && (fullyVisible || frame.height > viewportHeight);
    };

    const onWheel = (event: WheelEvent) => {
      if (!event.cancelable || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const deltaMode = event.deltaMode;
      const direction = Math.sign(event.deltaY);
      const atStart = track.scrollLeft <= 1;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      if ((direction < 0 && atStart) || (direction > 0 && atEnd) || !isPhotoCentered()) {
        // Forward page scroll directly when reduced motion disables Lenis.
        if (reducedMotion.matches) {
          event.preventDefault();
          const units = deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight
            : deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
          window.scrollBy({ top: event.deltaY * units, behavior: "instant" });
        }
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const now = performance.now();
      if (now - lastMove < 400) return;
      lastMove = now;
      move(direction);
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    return () => track.removeEventListener("wheel", onWheel);
  }, [move]);

  return { rail, move };
}
