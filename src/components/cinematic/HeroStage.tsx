"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Home banner background: NeuSix's own hero film (seven capability scenes, 35 s loop).
 * - Landscape screens get the 1920×1080 cut; portrait screens (phones, tablets held upright) get
 *   the 720×1280 cut, whose artwork sits in the lower half under the headline.
 * - The poster for the right orientation paints first (no script needed), then the video fades in
 *   once it can play. It switches cut if the screen is rotated, and pauses when scrolled away or
 *   the tab is hidden.
 * - Reduced motion or Save-Data: poster only.
 */
const CUTS = {
  wide: { video: "/media/hero-v3.mp4", poster: "/media/hero-v3.jpg" },
  tall: { video: "/media/hero-v3-m.mp4", poster: "/media/hero-v3-m.jpg" },
} as const;
const PORTRAIT = "(max-aspect-ratio: 1/1)";

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [cut, setCut] = useState<keyof typeof CUTS | null>(null);
  const [ready, setReady] = useState(false);

  // pick the cut for this screen (and follow rotation)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    const mq = window.matchMedia(PORTRAIT);
    const pick = () => {
      setReady(false);
      setCut(mq.matches ? "tall" : "wide");
    };
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  // play only while on screen and the tab is visible
  useEffect(() => {
    const v = vid.current;
    if (!v || !cut) return;
    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    if (root.current) io.observe(root.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [cut]);

  return (
    <div ref={root} aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-mist">
      <picture>
        <source media={PORTRAIT} srcSet={CUTS.tall.poster} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={CUTS.wide.poster} alt="" fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
      </picture>
      {cut && (
        <video
          ref={vid}
          key={cut}
          src={CUTS[cut].video}
          poster={CUTS[cut].poster}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {/* orchid tint from the NeuSix card gradient, laid over the film's own lilac */}
      <div className="pointer-events-none absolute inset-0 bg-orchid opacity-[.34] mix-blend-color" />
    </div>
  );
}
