import Image from "next/image";
import { profileSlug } from "@/content/profiles";

export type Person = { name: string; title: string; img: string; linkedin?: string };

const LINKEDIN_PATH =
  "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21H9.5V9.75Z";

/**
 * LinkedIn mark beside the name. It becomes a real link as soon as a profile URL is added to the
 * person's entry in content/about.ts; until then it is shown but inert (no dead link, no tab stop).
 */
function LinkedInMark({ p }: { p: Person }) {
  const glyph = (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[14px] fill-current">
      <path d={LINKEDIN_PATH} />
    </svg>
  );
  const base = "relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper text-navy transition-colors";
  if (p.linkedin) {
    return (
      <a
        href={p.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${p.name} on LinkedIn (opens in a new tab)`}
        className={`${base} hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-paper focus-visible:border-[#0a66c2] focus-visible:bg-[#0a66c2] focus-visible:text-paper`}
      >
        {glyph}
      </a>
    );
  }
  return <span aria-hidden className={base}>{glyph}</span>;
}

/**
 * A portrait card. Photos come from different shoots, so every portrait wears the site's lilac
 * tone at rest (one consistent set) and shows its true colour on hover or focus.
 */
export function PersonCard({ p, size = "md", tag, index = 0 }: { p: Person; size?: "lg" | "md"; tag?: string; index?: number }) {
  return (
    <figure className="lead-card group relative w-full" style={{ ["--i" as string]: index }}>
      <div className="lead-photo tone relative aspect-[283/360] overflow-hidden rounded-[22px] bg-lilac-soft ring-1 ring-ink/[.06]">
        <Image src={p.img} alt={`${p.name}, ${p.title}`} width={283} height={360} sizes={size === "lg" ? "280px" : "220px"} className="h-full w-full object-cover" />
        <span aria-hidden className="lead-glow" />
        <span aria-hidden className="lead-view">
          View profile
          <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current stroke-2"><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
      <figcaption className="mt-4">
        {tag && <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-navy"><i aria-hidden className="size-1.5 rounded-full bg-orange" />{tag}</span>}
        <div className="flex items-start justify-between gap-3">
          <p className={`min-w-0 font-medium leading-snug text-ink [overflow-wrap:anywhere] [hyphens:auto] ${size === "lg" ? "text-[17px]" : "text-[15px]"}`}>{p.name}</p>
          <LinkedInMark p={p} />
        </div>
        <p className="mt-1 text-[14px] leading-snug text-slate">{p.title}</p>
      </figcaption>
      {/* Whole card opens the profile panel; the LinkedIn mark sits above this layer. */}
      <a href={`#profile-${profileSlug(p.name)}`} className="lead-hit" aria-label={`View profile: ${p.name}, ${p.title}`} />
    </figure>
  );
}
