"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Counter } from "@/components/motion/Counter";
import { Button } from "@/components/ui/Button";
import { LinkArrow } from "@/components/ui/Icon";

export type HomeOutcome = { kicker: string; title: string; tab?: string; value: string; from: number; to: number; text: string };

const STEP_MS = 4000;

/**
 * Home "Shipping Impact · Typical outcomes" (team prototype layout, Dec 2026).
 * Left: heading, lead, Case Studies button and three outcome tabs; a thin bar under the selected
 * tab fills over 4 s, then the next one is selected. Right: a panel with the outcome's kicker,
 * title, a large rolling figure, its text, a 0–100% scale with the range marked, and the source.
 * Hover or focus pauses the cycle; it also pauses off screen and for reduced motion.
 */
export function HomeOutcomes({
  items,
  source = { label: "AI Transformation", href: "/services/ai-transformation-page" },
  cta = { label: "Case Studies", href: "/our-work/case-studies" },
}: {
  items: HomeOutcome[];
  source?: { label: string; href: string };
  cta?: { label: string; href: string };
}) {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(
      ([e]) => {
        const v = e.intersectionRatio >= 0.35;
        setVisible(v);
        if (v) setSeen(true);
      },
      { threshold: [0, 0.35, 1] },
    );
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const paused = hold || !visible || reduce;
  const o = items[active];
  const select = (i: number, focus = false) => {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
  };

  return (
    <div
      ref={root}
      className="grid gap-x-6 lg:grid-cols-2 lg:items-start"
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-8 lg:block">
        <div className="stagger md:col-start-1">
          <p className="eyebrow text-brand">Shipping Impact</p>
          <h2 id="outcomes-title" className="t-h2 mt-3 text-balance !text-[clamp(1.9rem,1.3rem+2.4vw,3.25rem)] !leading-[1.08]">
            Typical outcomes
          </h2>
          <p className="mt-5 max-w-[24em] text-base leading-relaxed text-slate">Measured in cycle time, cost, and reliability, not in slides.</p>
        </div>
        <div className="reveal mt-7 md:col-start-2 md:row-start-1 md:mt-0 lg:mt-7">
          <Button href={cta.href} variant="dark" className="group">
            {cta.label} <LinkArrow />
          </Button>
        </div>
        <div
          role="tablist"
          aria-label="Typical outcomes"
          className="reveal mt-12 border-b border-ink/10 md:col-span-2"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowRight") {
              e.preventDefault();
              select((active + 1) % items.length, true);
            }
            if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
              e.preventDefault();
              select((active + items.length - 1) % items.length, true);
            }
          }}
        >
          {items.map((it, i) => {
            const on = i === active;
            return (
              <button
                key={it.title}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`oc-tab-${i}`}
                aria-selected={on}
                aria-controls="oc-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                className={`relative block w-full border-t border-ink/10 pb-4 pt-[18px] text-left text-[clamp(17px,1.4vw,20px)] font-medium leading-[1.35] transition-colors ${on ? "text-ink" : "text-slate hover:text-ink"}`}
              >
                {it.tab ?? it.title}
                {on && (
                  <i
                    key={active}
                    aria-hidden
                    onAnimationEnd={() => setActive((a) => (a + 1) % items.length)}
                    className="ind-grow absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand"
                    style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: paused || !seen ? "paused" : "running" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="oc-panel"
        role="tabpanel"
        aria-labelledby={`oc-tab-${active}`}
        aria-live={paused ? "polite" : "off"}
        className="mt-10 flex flex-col rounded-[14px] bg-mist/80 p-7 sm:p-10 lg:mt-0 lg:min-h-[540px] lg:px-[46px] lg:py-10"
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
      >
        <div key={active} className="profile-in">
          <p className="eyebrow text-brand">{o.kicker}</p>
          <h3 className="mt-4 font-serif text-[clamp(22px,1.95vw,28px)] leading-[1.25] tracking-[-0.01em] text-ink">{o.title}</h3>
          <p className="mt-1.5 font-serif text-[clamp(72px,8.4vw,120px)] leading-none tracking-[-0.01em] text-ink [font-variant-numeric:lining-nums_proportional-nums]">
            {seen ? <Counter value={o.value} /> : o.value}
          </p>
          <p className="mt-4 max-w-[30em] text-[15px] leading-6 text-slate">{o.text}</p>
        </div>

        {/* 0–100% scale with the outcome's range marked */}
        <div aria-hidden className="mb-7 mt-7">
          <div className="relative h-10">
            <div className="absolute inset-x-0 top-5 h-px bg-ink/[.14]" />
            <div className="absolute inset-x-0 top-[17px] h-[7px] bg-[repeating-linear-gradient(90deg,rgb(15_15_31/.14)_0_1px,transparent_1px_5%)]" />
            <div className="absolute inset-x-0 top-3 h-4 bg-[repeating-linear-gradient(90deg,rgb(15_15_31/.35)_0_1px,transparent_1px_25%)] bg-[length:calc(100%+1px)_100%] opacity-70" />
            <i
              className="absolute top-[15px] h-[11px] rounded-[2px] bg-navy transition-[left,width] duration-1000 ease-out after:absolute after:-right-[5px] after:top-[.5px] after:size-2.5 after:rounded-full after:bg-navy after:shadow-[0_0_0_4px_rgba(49,49,104,.16)] after:content-['']"
              style={{ left: `${seen ? o.from : 0}%`, width: `${seen ? o.to - o.from : 0}%` }}
            />
          </div>
          <div className="relative mt-2 h-3.5 text-[11px] tabular-nums leading-[14px] text-slate">
            <span className="absolute left-0">0</span>
            <span className="absolute left-1/4 -translate-x-1/2">25</span>
            <span className="absolute left-1/2 -translate-x-1/2">50</span>
            <span className="absolute left-3/4 -translate-x-1/2">75</span>
            <span className="absolute right-0">100%</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-5">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase leading-[14px] tracking-[0.08em] text-ink">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            {source.label}
          </span>
          <Link
            href={source.href}
            aria-label={`${source.label}: learn more`}
            className="group grid size-9 place-items-center rounded-full border border-ink/15 bg-white transition-colors hover:border-ink"
          >
            <LinkArrow />
          </Link>
        </div>
      </div>
    </div>
  );
}
