import Image from "next/image";

export type Person = { name: string; title: string; img: string };

/**
 * A portrait card. Photos come from different shoots, so every portrait wears the site's lilac
 * tone at rest (one consistent set) and shows its true colour on hover or focus.
 */
export function PersonCard({ p, size = "md", tag, index = 0 }: { p: Person; size?: "lg" | "md"; tag?: string; index?: number }) {
  return (
    <figure className="lead-card group w-full" style={{ ["--i" as string]: index }}>
      <div className="lead-photo tone relative aspect-[283/360] overflow-hidden rounded-[22px] bg-lilac-soft ring-1 ring-ink/[.06]">
        <Image src={p.img} alt={`${p.name}, ${p.title}`} width={283} height={360} sizes={size === "lg" ? "280px" : "220px"} className="h-full w-full object-cover" />
        <span aria-hidden className="lead-glow" />
      </div>
      <figcaption className="mt-4">
        {tag && <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[11px] font-medium text-navy"><i aria-hidden className="size-1.5 rounded-full bg-orange" />{tag}</span>}
        <p className={`font-medium leading-snug text-ink [overflow-wrap:anywhere] [hyphens:auto] ${size === "lg" ? "text-[17px]" : "text-[15px]"}`}>{p.name}</p>
        <p className="mt-1 text-[14px] leading-snug text-slate">{p.title}</p>
      </figcaption>
    </figure>
  );
}
