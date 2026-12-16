import type { Metadata } from "next";
import { ProofStrip } from "@/components/cinematic/ProofStrip";
import { StatementBand, VideoCtaCard, SectionHead } from "@/components/cinematic/Bands";
import { CompetencyShowcase, type Competency } from "@/components/cinematic/CompetencyShowcase";
import { ApproachBand, ResourcesTeaser, ServiceShowcase, WhyBand } from "@/components/cinematic/HomeBlocks";
import { HomeOutcomes, type HomeOutcome } from "@/components/cinematic/HomeOutcomes";
import { SITE } from "@/content/site";
import { FAQS } from "@/content/extras";
import { ClientMarquee, FaqSection, ImpactCases, IndustriesStrip } from "@/components/cinematic/Extras";
import { HomeHero } from "@/components/cinematic/HomeHero";
import { ServiceLibrary } from "@/components/cinematic/ServiceLibrary";
import { pageMetadata } from "@/lib/seo";
import type { MediaId } from "@/content/media";

export const metadata: Metadata = pageMetadata("/");

/** Home banner only: the capability lines the banner cycles through, each with its own footage. */
/** "Typical outcomes": the ranges are the figures from NeuSix's AI Transformation outcome dials. */
const HOME_OUTCOME_FIGURES: HomeOutcome[] = [
  { kicker: "Cycle time", title: "Reduce cycle time by", value: "20–35%", from: 20, to: 35, text: "through our existing workflow optimization and intelligent workflow automation with absolute decision support." },
  { kicker: "Operation cost", title: "Cut operation cost by", value: "10–25%", from: 10, to: 25, text: "using our predictive and operations intelligence." },
  { kicker: "Reliability uptime", title: "Improve reliability uptime by", tab: "Improve reliability uptime by 95–99%", value: "95–99%", from: 95, to: 99, text: "with modernization, observability, and resilience patterns." },
];

const COMPETENCIES: Competency[] = [
  {
    label: "Enterprise Automation",
    code: "AUT",
    media: "comp-automation",
    icon: "automation",
    title: "Work that runs itself, with people in charge.",
    body: "We combine document AI, agents and workflow orchestration to take repetitive steps out of finance, operations and service, with approvals and audit trails built in.",
    uses: ["Document processing", "Agentic workflows", "Exception handling"],
    area: "Enterprise AI",
  },
  {
    label: "Edge Computing",
    code: "EDG",
    media: "hero-edge-ai",
    icon: "edge",
    title: "Intelligence where the data is born.",
    body: "We compress, deploy and manage AI models on cameras, gateways, vehicles and on-site servers, so decisions happen in milliseconds, keep working offline and keep sensitive data on the premises.",
    uses: ["On-device inference", "Fleet model updates", "Offline-first operations"],
    area: "Edge AI",
  },
  {
    label: "Building Sovereign Models",
    code: "SOV",
    media: "svc-modernization",
    icon: "sovereign",
    title: "Your models, your data, your rules.",
    body: "We train, adapt and run language and vision models on infrastructure you control, in your region and in your languages, with the governance, evaluation and security that regulated work demands.",
    uses: ["Private LLM hosting", "Domain fine-tuning", "Model governance"],
    area: "Frontier & Sovereign Models",
  },
  {
    label: "Digital Twins",
    code: "DTW",
    media: "hero-digital-twins",
    icon: "digital-twin",
    title: "Test it on the model, not the plant.",
    body: "We build live digital models of assets, sites and processes, fed by real sensor and operational data, so teams can monitor performance, simulate changes and try what-if decisions before touching the real thing.",
    uses: ["Asset monitoring", "Process simulation", "What-if planning"],
    area: "Digital Twins",
  },
  {
    label: "Extended Reality",
    code: "XR",
    media: "comp-xr",
    icon: "xr",
    title: "See the work before it exists.",
    body: "We build AR, VR and mixed-reality tools for training, remote assistance and design review, so teams can rehearse, inspect and decide inside a faithful model of the real thing.",
    uses: ["Immersive training", "Remote expert assistance", "Spatial design review"],
    area: "AR / VR / XR / MR",
  },
  {
    label: "Blockchain",
    code: "BCH",
    media: "comp-blockchain",
    icon: "blockchain",
    title: "Records every party can trust.",
    body: "We design shared-ledger workflows for provenance, verifiable credentials and settlement, so partners can exchange data without reconciling it all over again.",
    uses: ["Supply-chain provenance", "Verifiable credentials", "Tokenized assets"],
    area: "Blockchain",
  },
  {
    label: "Robotics/IoT",
    code: "ROB",
    media: "comp-robotics",
    icon: "robotics",
    title: "Connected machines that see, plan and act safely.",
    body: "We connect sensors, machines and robots from plant floor to field, and build the perception, motion planning and telemetry that let them work reliably alongside people.",
    uses: ["Autonomous navigation", "Condition monitoring", "Teleoperation"],
    area: "Physical AI",
  },
  {
    label: "Quantum Computing",
    code: "QC",
    media: "comp-quantum",
    icon: "quantum",
    title: "Ready for the next class of compute.",
    body: "We help teams find the optimization and simulation problems where quantum and quantum-inspired methods could pay off, and run focused pilots that test them honestly.",
    uses: ["Readiness assessment", "Optimization pilots", "Quantum-inspired solvers"],
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero
        eyebrow="Shipping Impact"
        title="Harnessing AI to create relevance, not just competence"
        lede="We modernize systems, redesign how work gets done, and deploy production-grade AI that delivers measurable business impact."
        primary={{ label: "Connect with us", href: "/contact-us" }}
        secondary={{ label: "Explore Capabilities", href: "/#capabilities" }}
        tertiary={{ label: "Explore Services", href: "/services/services-neusix" }}
        next={{ label: "See how we deliver", href: "#after-hero" }}
      />
      <div id="after-hero" className="scroll-mt-[var(--header-h)]" />

      <ClientMarquee />

      <ProofStrip
        stats={[
          { value: "6", label: "PhDs on our team" },
          // PLACEHOLDER: sample ROI figure until NeuSix confirms the real average. Replace before launch.
          { value: "250%", label: "average ROI delivered to clients" },
          { value: "98%", label: "client satisfaction" },
          { value: "160+", label: "years of combined applied research experience" },
        ]}
      />

      <StatementBand
        media="home-purpose"
        id="purpose-title"
        align="split"
        title="Purpose-built AI transformation. Measurable outcomes"
        ctas={[
          { label: "Explore Capabilities", href: "/#capabilities" },
          { label: "Explore Services", href: "/services/services-neusix" },
          { label: "Connect with us", href: "/contact-us" },
        ]}
      >
        NeuSix helps organizations move beyond competence to true relevance by modernizing systems, redesigning how work gets done, and deploying production-grade AI that delivers real operational and
        business impact.
      </StatementBand>

      <ServiceLibrary />

      <section aria-labelledby="competencies-title" className="section-y">
        <div id="capabilities" className="container-x scroll-mt-[calc(var(--header-h)+24px)]">
          <SectionHead id="competencies-title" title="Our competencies" />
          <div className="mt-[clamp(32px,4vw,56px)]">
            <CompetencyShowcase items={COMPETENCIES} />
          </div>
        </div>
      </section>

      <ServiceShowcase layout="list" />
      <IndustriesStrip />
      <ApproachBand />
      <section aria-labelledby="outcomes-title" className="section-y">
        <div className="container-x">
          <HomeOutcomes items={HOME_OUTCOME_FIGURES} />
        </div>
      </section>
      <ImpactCases />
      <WhyBand />
      <FaqSection items={FAQS} />
      <VideoCtaCard />
      <ResourcesTeaser />
    </>
  );
}
