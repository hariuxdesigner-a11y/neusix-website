import type { Metadata } from "next";
import Image from "next/image";
import { SectionHead, VideoCtaCard } from "@/components/cinematic/Bands";
import { Button } from "@/components/ui/Button";
import { PersonCard } from "@/components/leadership/PersonCard";
import { SpecialistGrid } from "@/components/leadership/SpecialistGrid";
import { ProfileDrawer } from "@/components/leadership/ProfileDrawer";
import { DNA, LEADERSHIP, LEADERSHIP_ORDER, MISSION, SPECIALISTS, SPECIALIST_GROUPS, VISION } from "@/content/about";
import { SHOW_LEADERSHIP, SITE_URL } from "@/content/site";
import { Breadcrumbs, JsonLd, pageMetadata } from "@/lib/seo";

// Hidden from navigation and search until real profiles arrive (see SHOW_LEADERSHIP in content/site.ts).
export const metadata: Metadata = SHOW_LEADERSHIP
  ? pageMetadata("/leadership")
  : { ...pageMetadata("/leadership"), robots: { index: false, follow: false } };

const leaders = LEADERSHIP_ORDER.map((n) => LEADERSHIP.find((p) => p.name === n)!);
const advisory = (title: string) => (/advisory board/i.test(title) ? "Advisory Board" : undefined);

/** Two drifting columns of leadership portraits for the banner (decorative; the people are listed below). */
function Mosaic() {
  const colA = [leaders[0], leaders[3], leaders[6]];
  const colB = [leaders[1], leaders[4], ...SPECIALISTS.slice(0, 1)];
  const colC = [leaders[2], leaders[5], ...SPECIALISTS.slice(1, 2)];
  const col = (list: typeof leaders, dir: "up" | "down") => (
    <div className={`lead-col lead-col-${dir}`}>
      {[...list, ...list].map((p, k) => (
        <div key={`${p.name}-${k}`} className="tone relative aspect-[283/360] w-full overflow-hidden rounded-[20px] bg-lilac-soft">
          <Image src={p.img} alt="" width={283} height={360} sizes="220px" priority={k < 2} className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="lead-mosaic">
      {col(colA, "up")}
      {col(colB, "down")}
      {col(colC, "up")}
    </div>
  );
}

export default function LeadershipPage() {
  const people = [...leaders, ...SPECIALISTS];
  const specialistsOrdered = SPECIALIST_GROUPS.flatMap((g) => g.names.map((n) => SPECIALISTS.find((p) => p.name === n)!));
  const drawerPeople = [...leaders.map((p) => ({ ...p, tag: advisory(p.title) })), ...specialistsOrdered];
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }, { name: "Leadership", path: "/leadership" }]} />
      <JsonLd
        data={{
          "@type": "AboutPage",
          name: "NeuSix Leadership",
          url: `${SITE_URL}/leadership`,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          mainEntity: people.map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.title, image: `${SITE_URL}${p.img}`, worksFor: { "@id": `${SITE_URL}/#organization` } })),
        }}
      />

      {/* ── Banner ─────────────────────────────────────────────────────────── */}
      <section aria-labelledby="page-title" data-light-top="glass" className="section-hero lead-hero relative isolate overflow-hidden">
        <div className="container-x grid min-h-[min(88svh,860px)] items-center gap-10 pb-[clamp(40px,5vw,72px)] pt-[calc(var(--header-h)+clamp(32px,5vw,72px))] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
          <div className="stagger relative z-10">
            <p className="eyebrow text-brand">Leadership</p>
            <h1 id="page-title" className="t-display mt-4 max-w-[13ch] text-balance">
              The people who ship impact
            </h1>
            <p className="mt-6 max-w-[48ch] text-[clamp(1.05rem,.98rem+.35vw,1.25rem)] leading-relaxed text-body">
              Meet the leaders, advisors and practice heads who set NeuSix’s direction and hold every engagement to one standard: measurable outcomes, not just competence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#leaders">Meet the team</Button>
              <Button href="/about" variant="light">
                About NeuSix
              </Button>
            </div>
            <dl className="mt-12 flex gap-10">
              <div>
                <dt className="text-[13px] text-slate">Leadership team</dt>
                <dd className="font-serif text-[clamp(2rem,1.6rem+1.6vw,3rem)] leading-none text-ink">{leaders.length}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-slate">Specialists &amp; practice leads</dt>
                <dd className="font-serif text-[clamp(2rem,1.6rem+1.6vw,3rem)] leading-none text-ink">{SPECIALISTS.length}</dd>
              </div>
            </dl>
          </div>
          <Mosaic />
        </div>
      </section>

      {/* ── Leadership team ───────────────────────────────────────────────── */}
      <section id="leaders" aria-labelledby="leaders-title" className="container-x section-y scroll-mt-24">
        <SectionHead
          id="leaders-title"
          eyebrow="Leadership team"
          title="Our leadership team: positioned for impact"
          text="Executive leadership and advisors who set direction, governance and the standard every engagement is held to."
        />
        <ul className="mt-[clamp(32px,4vw,56px)] flex flex-wrap justify-center gap-x-4 gap-y-12 sm:gap-x-[clamp(16px,2.4vw,36px)] sm:gap-y-14 lg:justify-start">
          {leaders.map((p, k) => (
            <li key={p.name} className="lead-in w-[calc(50%-8px)] sm:w-[clamp(220px,26vw,280px)]">
              <PersonCard p={p} size="lg" tag={advisory(p.title)} index={k % 4} />
            </li>
          ))}
        </ul>
      </section>

      {/* ── Specialists ───────────────────────────────────────────────────── */}
      <section aria-labelledby="specialists-title" className="section-box bg-mist/70">
        <div className="container-x section-pad">
          <SectionHead
            id="specialists-title"
            eyebrow="Specialists"
            title="Architects, Engineers & Specialists"
            text="The architects, delivery, design and practice heads who turn strategy into production systems."
          />
          <SpecialistGrid people={SPECIALISTS} groups={SPECIALIST_GROUPS} />
        </div>
      </section>

      {/* ── How we lead ───────────────────────────────────────────────────── */}
      <section aria-labelledby="lead-how" className="container-x section-y">
        <SectionHead id="lead-how" eyebrow="How we lead" title="Four commitments behind every decision" />
        <ol className="stagger mt-[clamp(28px,3.5vw,48px)] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DNA.map((d, k) => (
            <li key={d.title} className="rounded-card border border-ink/10 bg-paper p-6">
              <span className="font-mono text-[12px] text-brand">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="t-h4 mt-3">{d.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{d.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-[clamp(28px,3.5vw,48px)] grid gap-4 lg:grid-cols-2">
          {[
            ["Vision", VISION],
            ["Mission", MISSION],
          ].map(([k, t]) => (
            <div key={k} className="rounded-card bg-mist p-[clamp(24px,3vw,40px)]">
              <h3 className="eyebrow text-brand">{k}</h3>
              <p className="mt-4 font-serif text-[clamp(1.15rem,1rem+.7vw,1.5rem)] leading-snug text-ink">{t}</p>
            </div>
          ))}
        </div>
      </section>

      <VideoCtaCard
        title="Talk to our leadership"
        body="In a 30-minute call, we’ll understand your goals and constraints, share a practical path to measurable impact, and outline next steps, with no obligations."
      />

      <ProfileDrawer people={drawerPeople} />
    </>
  );
}
