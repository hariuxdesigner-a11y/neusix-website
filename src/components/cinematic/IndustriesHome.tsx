"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MediaPoster } from "@/components/media/MediaPoster";
import type { MediaId } from "@/content/media";

type Item = { name: string; slug: string; media: MediaId; where: string };

const STEP_MS = 3600;
/** where the floating capability tags sit on the image (left %, top %) */
const TAG_POS: [number, number][] = [
  [7, 24],
  [40, 42],
  [10, 62],
  [44, 80],
];

/**
 * Home "Industries" (team prototype layout, Dec 2026):
 * - left: a numbered list; the selected industry opens its "where we help" line, and a thin bar
 *   under it fills over 3.6 s, then the next industry is selected;
 * - right: one square image (sticky on desktop) with the industry name in a chip and up to four
 *   capability tags floating over it.
 * Hover or focus selects an industry and pauses the cycle; it also pauses off screen and for
 * reduced motion.
 */
export function IndustriesHome({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [tagsOn, setTagsOn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.intersectionRatio >= 0.3), { threshold: [0, 0.3, 1] });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // floating tags fade in a beat after each change
  useEffect(() => {
    setTagsOn(false);
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setTagsOn(true)));
    return () => cancelAnimationFrame(r);
  }, [active]);

  const paused = hold || !visible || reduce;
  const next = () => setActive((a) => (a + 1) % items.length);
  const pick = (i: number, delay = 0) => {
    if (hoverT.current) clearTimeout(hoverT.current);
    if (delay) hoverT.current = setTimeout(() => setActive(i), delay);
    else setActive(i);
  };

  const cur = items[active];
  const tags = cur.where.replace(/\.$/, "").split(/,\s*/).slice(0, 4);

  return (
    <div
      ref={root}
      className="mt-[clamp(40px,4.5vw,64px)] grid gap-x-6 lg:grid-cols-12 lg:items-start"
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      {/* image: square, sticky on desktop; above the list on tablet and phone */}
      <Link
        href={`/our-work/industries#${cur.slug}`}
        tabIndex={-1}
        aria-hidden
        className="relative isolate mb-7 block overflow-hidden rounded-[14px] lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:order-2 lg:col-span-6 lg:col-start-7 lg:mb-0"
      >
        <div className="relative aspect-[16/10] lg:aspect-square">
          {items.map((it, i) => (
            <div key={it.slug} className={`absolute inset-0 transition-opacity duration-[800ms] ${i === active ? "opacity-100" : "opacity-0"}`}>
              <MediaPoster
                id={it.media}
                className={`size-full transition-transform ease-linear ${i === active ? "scale-100 duration-[5000ms]" : "scale-[1.08] duration-0"}`}
                sizes="(min-width: 1024px) 50vw, 94vw"
              />
            </div>
          ))}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[34%] bg-gradient-to-t from-paper/55 to-paper/0" />
          <span className="absolute left-4 top-4 z-[4] rounded-lg bg-paper/90 px-3 py-2 text-[11px] font-medium uppercase leading-[14px] tracking-[0.08em] text-ink backdrop-blur-md">
            {cur.name}
          </span>
          <span className="absolute inset-0 z-[4] hidden md:block">
            {tags.map((t, k) => (
              <span
                key={cur.slug + t}
                className={`absolute inline-flex max-w-[60%] items-center gap-2 rounded-md bg-paper/90 px-2.5 py-[7px] text-[11px] font-medium uppercase leading-[14px] tracking-[0.06em] text-ink backdrop-blur-sm transition-[opacity,transform] duration-500 ease-out ${tagsOn ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                style={{ left: `${TAG_POS[k][0]}%`, top: `${TAG_POS[k][1]}%`, transitionDelay: `${150 + k * 120}ms` }}
              >
                <span aria-hidden className="size-1.5 flex-none rounded-full bg-brand shadow-[0_0_0_4px_rgba(64,62,142,.18)]" />
                {t}
              </span>
            ))}
          </span>
        </div>
      </Link>

      {/* the list */}
      <ol className="border-b border-ink/10 lg:order-1 lg:col-span-6">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.slug} className="border-t border-ink/10">
              <Link
                href={`/our-work/industries#${it.slug}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i, 140)}
                onPointerLeave={() => hoverT.current && clearTimeout(hoverT.current)}
                onFocus={() => pick(i)}
                aria-current={on ? "true" : undefined}
                className="group grid min-h-[58px] grid-cols-[44px_minmax(0,1fr)_28px] items-center py-3.5"
              >
                <span className={`text-xs tabular-nums transition-colors ${on ? "text-brand" : "text-slate"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`text-[clamp(16px,1.3vw,18px)] font-medium leading-[1.35] transition-colors ${on ? "text-ink" : "text-ink/[.62] group-hover:text-ink"}`}>{it.name}</span>
                <span
                  aria-hidden
                  className={`grid size-7 place-items-center rounded-full bg-ink text-paper transition-[opacity,transform] duration-300 ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}
                >
                  <svg viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-[1.6]">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
              <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="max-w-[36em] pb-[18px] pl-11 pr-8 text-[15px] leading-6 text-slate max-md:pr-0">{it.where}</p>
                </div>
              </div>
              <div aria-hidden className="relative -mb-px ml-11 h-0.5 overflow-hidden">
                {on && (
                  <i
                    key={active}
                    onAnimationEnd={next}
                    className="ind-grow absolute inset-0 origin-left bg-brand"
                    style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
