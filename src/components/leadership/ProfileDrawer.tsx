"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILES, profileSlug } from "@/content/profiles";
import type { Person } from "./PersonCard";

type Entry = Person & { tag?: string };

const LINKEDIN_PATH =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21H9.5V9.75Z";

const PREFIX = "#profile-";

/**
 * Side panel with a person's profile. Cards link to #profile-<slug>, so every profile has its own
 * shareable address; the panel opens from that hash (also on page load), steps through people with
 * the arrow buttons or ← →, and closes with Esc, the close button or a click outside.
 * Built on <dialog>, so focus stays inside the panel and the page behind is inert while it is open.
 */
export function ProfileDrawer({ people }: { people: Entry[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const viaNav = useRef(false);
  const [index, setIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(false);

  const fromHash = useCallback(() => {
    const h = decodeURIComponent(window.location.hash);
    if (!h.startsWith(PREFIX)) return null;
    const k = people.findIndex((p) => profileSlug(p.name) === h.slice(PREFIX.length));
    return k >= 0 ? k : null;
  }, [people]);

  // Open from the address on load, and whenever a card link changes the hash.
  useEffect(() => {
    const sync = (nav: boolean) => {
      const k = fromHash();
      if (k !== null) {
        if (nav) viaNav.current = true;
        setIndex(k);
      } else {
        setShown(false);
      }
    };
    sync(false);
    const onHash = () => sync(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [fromHash]);

  // Show the dialog once a person is chosen; slide in on the next frame.
  useEffect(() => {
    const d = ref.current;
    if (index === null || !d) return;
    if (!d.open) {
      d.showModal();
      requestAnimationFrame(() => setShown(true));
    }
  }, [index]);

  // After the slide-out, really close the dialog.
  useEffect(() => {
    const d = ref.current;
    if (shown || !d?.open) return;
    const t = setTimeout(() => {
      d.close();
      setIndex(null);
    }, 280);
    return () => clearTimeout(t);
  }, [shown]);

  const close = useCallback(() => {
    if (viaNav.current) {
      viaNav.current = false;
      history.back(); // returns to the page address; hashchange then slides the panel out
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setShown(false);
    }
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setIndex((k) => {
        if (k === null) return k;
        const n = (k + dir + people.length) % people.length;
        history.replaceState(history.state, "", PREFIX + profileSlug(people[n].name));
        return n;
      });
      ref.current?.querySelector(".profile-scroll")?.scrollTo({ top: 0 });
    },
    [people],
  );

  const p = index !== null ? people[index] : null;
  const prof = p ? PROFILES[p.name] : undefined;
  const prev = index !== null ? people[(index - 1 + people.length) % people.length] : null;
  const next = index !== null ? people[(index + 1) % people.length] : null;
  const first = p ? p.name.replace(/^Dr\.\s*/, "").split(" ")[0] : "";

  return (
    <dialog
      ref={ref}
      aria-labelledby="profile-name"
      data-shown={shown || undefined}
      className="profile-drawer"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {p && (
        <div className="flex h-full flex-col bg-paper">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3 border-b border-ink/[.07] px-5 py-3 sm:px-7">
            <p className="font-mono text-[12px] tracking-wide text-slate">
              {String(index! + 1).padStart(2, "0")} / {String(people.length).padStart(2, "0")}
            </p>
            <button type="button" onClick={close} aria-label="Close profile" className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink/30 hover:bg-mist">
              <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current stroke-2">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="profile-scroll flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-6 sm:px-7">
            <div key={p.name} className="profile-in">
              <div className="grid grid-cols-[112px_minmax(0,1fr)] items-end gap-5 sm:grid-cols-[148px_minmax(0,1fr)]">
                <div className="relative aspect-[283/360] overflow-hidden rounded-[18px] bg-lilac-soft ring-1 ring-ink/[.06]">
                  <Image src={p.img} alt="" width={283} height={360} sizes="148px" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 pb-1">
                  {p.tag && (
                    <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-navy">
                      <i aria-hidden className="size-1.5 rounded-full bg-orange" />
                      {p.tag}
                    </span>
                  )}
                  <h2 id="profile-name" className="text-[clamp(22px,2.2vw,28px)] font-medium leading-tight text-ink [overflow-wrap:anywhere] [hyphens:auto]">
                    {p.name}
                  </h2>
                  <p className="mt-1.5 text-[15px] text-slate">{p.title}</p>
                  {p.linkedin ? (
                    <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-9 items-center gap-2 rounded-full bg-[#0a66c2] px-3.5 text-[13px] font-medium text-paper transition-opacity hover:opacity-90">
                      <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-current"><path d={LINKEDIN_PATH} /></svg>
                      LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="mt-4 inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-ink/10 px-3.5 text-[13px] font-medium text-slate">
                      <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-current"><path d={LINKEDIN_PATH} /></svg>
                      LinkedIn coming soon
                    </span>
                  )}
                </div>
              </div>

              {prof?.sample && (
                <p className="mt-6 rounded-xl bg-mist px-3.5 py-2.5 text-[13px] text-navy">Sample profile: full details to follow.</p>
              )}

              {prof && (
                <>
                  <Block title={`About ${first}`}>
                    <p className="text-[16px] leading-relaxed text-body">{prof.bio}</p>
                  </Block>

                  <Block title="Experience">
                    <ol className="relative space-y-5 border-l border-ink/10 pl-5">
                      {prof.experience.map((x, k) => (
                        <li key={k} className="relative">
                          <span aria-hidden className={`absolute -left-[25px] top-1.5 size-2.5 rounded-full ring-4 ring-paper ${k === 0 ? "bg-brand" : "bg-ink/20"}`} />
                          <p className="text-[15px] font-medium text-ink">{x.role}</p>
                          <p className="mt-0.5 text-[14px] text-slate">
                            {x.org} · {x.years}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </Block>

                  <Block title="Qualifications">
                    <ul className="space-y-2.5">
                      {prof.qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-3 text-[15px] text-body">
                          <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-orange" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </Block>

                  <Block title="Areas of expertise">
                    <ul className="flex flex-wrap gap-2">
                      {prof.expertise.map((t) => (
                        <li key={t} className="rounded-full bg-lilac-soft px-3 py-1.5 text-[13px] font-medium text-navy">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Block>
                </>
              )}
            </div>
          </div>

          {/* Previous / next */}
          <div className="grid grid-cols-2 gap-3 border-t border-ink/[.07] px-5 py-3 sm:px-7">
            <button type="button" onClick={() => step(-1)} className="group flex min-w-0 items-center gap-2.5 rounded-xl p-2 text-left transition-colors hover:bg-mist">
              <span aria-hidden className="text-slate transition-transform group-hover:-translate-x-0.5">←</span>
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider text-slate">Previous</span>
                <span className="block truncate text-[14px] font-medium text-ink">{prev?.name}</span>
              </span>
            </button>
            <button type="button" onClick={() => step(1)} className="group flex min-w-0 items-center justify-end gap-2.5 rounded-xl p-2 text-right transition-colors hover:bg-mist">
              <span className="min-w-0">
                <span className="block text-[11px] uppercase tracking-wider text-slate">Next</span>
                <span className="block truncate text-[14px] font-medium text-ink">{next?.name}</span>
              </span>
              <span aria-hidden className="text-slate transition-transform group-hover:translate-x-0.5">→</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h3 className="eyebrow mb-4 text-brand">{title}</h3>
      {children}
    </section>
  );
}
