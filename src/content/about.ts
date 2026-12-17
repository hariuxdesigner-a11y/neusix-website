/* About page content: copied verbatim from https://www.neusix.com/about (17 Nov 2026). */

export const ABOUT_INTRO = [
  "NeuSix is a DeepTech AI transformation company that partners with forward-thinking enterprises to harness artificial intelligence for sustainable competitive advantage. We go beyond surface-level AI adoption we embed intelligence into the core of your business operations, products, and decision-making.",
  "Founded with a singular mission to bridge the gap between AI’s promise and enterprise reality, we bring together deep technical expertise, industry insight, and a disciplined execution framework to deliver outcomes that matter.",
  "Our approach is grounded in a simple belief: AI should create relevance not just competence. Every engagement we undertake is designed to ship impact, ship value, ship transparency, and ship ROI.",
];

/* About page "NeuSix Scoreboard". Kept in line with the home page figures (Dec 2026):
   160+ years of combined applied research experience, 98% client satisfaction, 6 PhDs, a team of 70+. */
export const ABOUT_STATS = [
  { value: "160+", label: "Years of Combined Applied Research Experience" },
  { value: "98%", label: "Client Satisfaction Score" },
  { value: "70+", label: "Squad Size: Engineers, Researchers & Specialists" },
  { value: "6", label: "PhDs on Our Team" },
  { value: "6", label: "Core Service Lines Across AI, Digital & Engineering" },
];

export const DNA = [
  { title: "Shipping Impact", text: "We measure success by the tangible business outcomes we create not by the volume of code we write." },
  { title: "Shipping Value", text: "Every solution is designed to deliver ROI that stakeholders can see, measure, and defend." },
  { title: "Shipping Transparency", text: "We operate as an extension of your team with full visibility into progress, risks, and decisions." },
  { title: "Shipping ROI", text: "From discovery to scale, every phase is engineered to protect and accelerate your investment." },
];

export const VISION =
  "To redefine how businesses create relevance and long-term value in the digital era by harnessing the full potential of AI, human collaboration, and purpose-driven innovation.";
export const MISSION =
  "We harness AI, modern technology, and deep insights to craft intelligent, scalable solutions that create measurable impact, drive enterprise transformation, and foster sustainable growth globally.";

export const SCOREBOARD = [
  { value: "160+", label: "Years Exp." },
  { value: "98%", label: "Satisfaction" },
  { value: "70+", label: "Squad size" },
  { value: "6", label: "PhDs" },
];

export const AWARDS = [
  { img: "/assets/a-r-1.svg", text: "Customer-Centric Enterprise Leadership Award at the @Global CXO Hive 2026" },
  { img: "/assets/a-r-2.svg", text: "TAMPI Bengaluru GCC Excellence Award, in recognition of exclusive innovation" },
];

export const PRESENCE = [
  { icon: "/assets/g-d-orange.svg", title: "Delivery Hubs", text: "India is the core location for delivery hubs." },
  { icon: "/assets/g-d-blue.svg", title: "Client Proximity", text: "USA, UAE, UK, and ANZ are client proximity locations." },
  { icon: "/assets/g-d-support.svg", title: "Support Model", text: "Follow-the-sun 24/7 delivery is the support model." },
];

/* Leadership & team: present in the live page's markup but hidden on every screen size
   (Webflow class "fs-hide"). Kept here so it can be switched on without re-entering data:
   set SHOW_TEAM to true. Titles follow the desktop block of the live page. */
export const SHOW_TEAM = false;
export const LEADERSHIP = [
  { name: "Dr. Balarama Krishnan Tanjore", title: "Chief Executive Officer", img: "/assets/dr-balarama-krishnan-tanjore.png" },
  { name: "Harsh Patel", title: "CTrO & CSO", img: "/assets/harsh-patel-69fda5.png" },
  { name: "Sanjeev Subhedar", title: "CSO & Advisory Board", img: "/assets/sanjeev-subhedar.png" },
  { name: "Sushil Pillari", title: "CRO & Advisory Board", img: "/assets/sushil-pillari-69fda5.png" },
  { name: "Lalitha Karumuru", title: "Executive Director", img: "/assets/lalitha-karumuru.png" },
  { name: "Venkatasubramanian Srinivasan", title: "COO & CIO", img: "/assets/venkatasubramanian-srinivasan02.png" },
  { name: "Narendra Kamaraju", title: "Executive Chairman", img: "/assets/narendra-kamaraju.png" },
];
export const SPECIALISTS = [
  { name: "Santosh Kumar Lamba", title: "VP - Sales (US)", img: "/assets/santosh-kumar-lamba.png" },
  { name: "Naresh Bingi", title: "Head of Design", img: "/assets/naresh-bingi-69fdbc.png" },
  { name: "Surendra Lakshminarayana", title: "VP - Sales (APAC)", img: "/assets/surendra-lakshminarayana.png" },
  { name: "Divya Chengalvarayan", title: "Head of Delivery", img: "/assets/divya-chengalvarayan.png" },
  { name: "Joseph Vithayathil", title: "Technical Architect", img: "/assets/joseph-vithayathil.png" },
  { name: "Chandrababu N. Rayavaram", title: "Principal AI Architect", img: "/assets/chandrababu-n-rayavaram.png" },
  { name: "Ajay Kumar Kota", title: "Chief AI Architect", img: "/assets/ajay-kumar-kota.png" },
  { name: "Thawpeek Abbasali", title: "Principal Software Architect", img: "/assets/thawpeek-abbasali02.png" },
  { name: "Sekhar Bhetalam", title: "Head of Mobile Practice", img: "/assets/sekhar-bhetalam02.png" },
  { name: "Devakumaran Kailasapathy", title: "Engineering Head", img: "/assets/devakumaran-kailasapathy02.png" },
];

/* LinkedIn: add `linkedin: "https://www.linkedin.com/in/..."` to any entry above and the icon on its
   Leadership page card becomes a link (it is shown, but not clickable, until then). */

/* Leadership page (/leadership): the same people, ordered by role, with specialist groups for the filter. */
export const LEADERSHIP_ORDER = [
  "Narendra Kamaraju",
  "Dr. Balarama Krishnan Tanjore",
  "Lalitha Karumuru",
  "Venkatasubramanian Srinivasan",
  "Harsh Patel",
  "Sanjeev Subhedar",
  "Sushil Pillari",
];
export const SPECIALIST_GROUPS = [
  { key: "sales", label: "Sales", names: ["Santosh Kumar Lamba", "Surendra Lakshminarayana"] },
  { key: "architecture", label: "Architecture", names: ["Ajay Kumar Kota", "Chandrababu N. Rayavaram", "Thawpeek Abbasali", "Joseph Vithayathil"] },
  { key: "delivery", label: "Delivery & Engineering", names: ["Divya Chengalvarayan", "Devakumaran Kailasapathy"] },
  { key: "design", label: "Design & Mobile", names: ["Naresh Bingi", "Sekhar Bhetalam"] },
] as const;
