"use client";

import { useState } from "react";
import { PersonCard, type Person } from "./PersonCard";

type Group = { key: string; label: string; names: readonly string[] };

/** Specialists with a function filter. Every card stays in the page (filtered ones are hidden), so nothing is lost without JS. */
export function SpecialistGrid({ people, groups }: { people: Person[]; groups: readonly Group[] }) {
  const [active, setActive] = useState<string>("all");
  const groupOf = (name: string) => groups.find((g) => g.names.includes(name))?.key;
  const ordered = groups.flatMap((g) => g.names.map((n) => people.find((p) => p.name === n)!).filter(Boolean));
  const shown = (p: Person) => active === "all" || groupOf(p.name) === active;
  const count = ordered.filter(shown).length;

  return (
    <div>
      <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by function">
        {[{ key: "all", label: "Everyone" }, ...groups].map((g) => {
          const on = active === g.key;
          const n = "names" in g ? g.names.length : ordered.length;
          return (
            <button
              key={g.key}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(g.key)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors ${on ? "border-ink bg-ink text-paper" : "border-ink/10 bg-paper text-ink hover:border-ink/30"}`}
            >
              {g.label}
              <span className={`font-mono text-[11px] ${on ? "text-paper/75" : "text-slate"}`}>{n}</span>
            </button>
          );
        })}
        <p className="sr-only" aria-live="polite">
          Showing {count} {count === 1 ? "person" : "people"}
        </p>
      </div>
      <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-10 sm:gap-x-[clamp(16px,2vw,28px)] sm:gap-y-12">
        {ordered.map((p, k) => (
          <li key={p.name} hidden={!shown(p)} className="lead-in w-[calc(50%-8px)] sm:w-[clamp(170px,19vw,220px)]">
            <PersonCard p={p} index={k % 5} />
          </li>
        ))}
      </ul>
    </div>
  );
}
