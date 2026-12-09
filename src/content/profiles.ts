/* Profile details for the Leadership page side panel.

   SAMPLE CONTENT: every entry below is a stand-in, written only from the person's role, until the
   real bio, experience and qualifications arrive. Entries with `sample: true` show a small
   "Sample profile" note in the panel. To publish a real profile, replace that person's entry and
   set `sample: false` (or remove the line). */

export type Profile = {
  bio: string;
  experience: { role: string; org: string; years: string }[];
  qualifications: string[];
  expertise: string[];
  sample?: boolean;
};

const PREVIOUS = { role: "Previous role", org: "Company name", years: "20XX – 20XX" };
const QUALS = ["Degree, Institution", "Certification, Issuing body"];

const sample = (title: string, bio: string, expertise: string[]): Profile => ({
  bio,
  experience: [{ role: title, org: "NeuSix", years: "Present" }, PREVIOUS],
  qualifications: QUALS,
  expertise,
  sample: true,
});

export const PROFILES: Record<string, Profile> = {
  "Narendra Kamaraju": sample(
    "Executive Chairman",
    "Narendra sets NeuSix's long-term direction and governance, working with the board and leadership team on strategy, partnerships and growth.",
    ["Corporate strategy", "Governance", "Partnerships", "Growth"],
  ),
  "Dr. Balarama Krishnan Tanjore": sample(
    "Chief Executive Officer",
    "Balarama leads NeuSix's strategy and direction, from client partnerships to how the company builds and ships AI products.",
    ["AI strategy", "Leadership", "Applied research", "Client partnerships"],
  ),
  "Lalitha Karumuru": sample(
    "Executive Director",
    "Lalitha oversees company operations and governance, keeping teams, finance and delivery aligned with NeuSix's goals.",
    ["Operations", "Governance", "Finance", "People"],
  ),
  "Venkatasubramanian Srinivasan": sample(
    "COO & CIO",
    "Venkatasubramanian runs operations and information systems, making sure delivery, infrastructure and internal processes scale with the business.",
    ["Operations", "IT strategy", "Infrastructure", "Process"],
  ),
  "Harsh Patel": sample(
    "CTrO & CSO",
    "Harsh leads transformation and strategy, shaping how clients adopt AI across their business.",
    ["Digital transformation", "Strategy", "AI adoption", "Enterprise AI"],
  ),
  "Sanjeev Subhedar": sample(
    "CSO & Advisory Board",
    "Sanjeev advises NeuSix on strategy as a member of its Advisory Board.",
    ["Strategy", "Advisory", "Market expansion"],
  ),
  "Sushil Pillari": sample(
    "CRO & Advisory Board",
    "Sushil advises NeuSix on revenue and growth as a member of its Advisory Board.",
    ["Revenue growth", "Advisory", "Go-to-market"],
  ),
  "Santosh Kumar Lamba": sample(
    "VP - Sales (US)",
    "Santosh leads client relationships and new business for NeuSix in the United States.",
    ["Enterprise sales", "Client relationships", "US market"],
  ),
  "Surendra Lakshminarayana": sample(
    "VP - Sales (APAC)",
    "Surendra leads client relationships and new business for NeuSix across Asia Pacific.",
    ["Enterprise sales", "Client relationships", "APAC market"],
  ),
  "Ajay Kumar Kota": sample(
    "Chief AI Architect",
    "Ajay shapes the architecture of NeuSix's AI solutions, from model selection to production deployment.",
    ["AI architecture", "Machine learning", "Generative AI", "MLOps"],
  ),
  "Chandrababu N. Rayavaram": sample(
    "Principal AI Architect",
    "Chandrababu designs AI systems for client engagements, taking them from prototype to production.",
    ["AI architecture", "Machine learning", "Data platforms"],
  ),
  "Thawpeek Abbasali": sample(
    "Principal Software Architect",
    "Thawpeek designs the software architecture behind NeuSix products and client platforms.",
    ["Software architecture", "Cloud", "Microservices"],
  ),
  "Joseph Vithayathil": sample(
    "Technical Architect",
    "Joseph designs technical solutions for client engagements and guides teams through the build.",
    ["Solution architecture", "Cloud", "Integration"],
  ),
  "Divya Chengalvarayan": sample(
    "Head of Delivery",
    "Divya leads delivery across NeuSix engagements, keeping projects on time, on scope and to standard.",
    ["Delivery management", "Agile", "Client success"],
  ),
  "Devakumaran Kailasapathy": sample(
    "Engineering Head",
    "Devakumaran leads NeuSix's engineering teams and the practices they build with.",
    ["Engineering leadership", "Platform engineering", "Quality"],
  ),
  "Naresh Bingi": sample(
    "Head of Design",
    "Naresh leads product and experience design across NeuSix engagements.",
    ["Product design", "UX", "Design systems"],
  ),
  "Sekhar Bhetalam": sample(
    "Head of Mobile Practice",
    "Sekhar leads the mobile practice, from app strategy to build and release.",
    ["Mobile apps", "iOS & Android", "Cross-platform"],
  ),
};

/** URL-safe id for a person, used in the page address (#profile-harsh-patel). */
export const profileSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/^dr\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
