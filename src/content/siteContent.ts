/**
 * ============================================================
 *  SITE CONTENT — edit everything visitors read here.
 *  No component needs touching to change copy.
 *  Items marked [REPLACE] are placeholders: swap in real details.
 * ============================================================
 */

/* ---------- Identity & status ---------- */
export const profile = {
  firstName: "Farouq",
  fullName: "Farouq Agboola",
  role: "Legal Virtual Assistant · Executive Assistant",
  tagline: "Organized. Discreet. Dependable.",
  promise: "I keep your cases moving and your practice running smoothly.",
  // Status chip in the hero. Set available: false to show a neutral "Fully booked" state.
  available: true,
  statusText: "Available for new engagements",
  // PHOTO: drop your portrait at src/assets/farouq-photo.jpg (portrait, ~1200×1500px).
  // It is picked up automatically; until then a silhouette is shown.
  photoAlt: "Portrait of Farouq, Legal Virtual Assistant",
};

/* ---------- About ---------- */
export const about = {
  heading: "A steady pair of hands behind your practice.",
  bio: [
    "I am Farouq, a remote legal and executive assistant based in Abuja. For the past [REPLACE: X] years I have supported solicitors, barristers and in-house teams with the work that keeps a practice on schedule: diaries, deadlines, documents and clients.",
    "I work inside your systems, follow your house style and keep matters tidy. Court dates are diarised twice. Correspondence goes out on time. Files are named so anyone can find them.",
    "I keep communication short and clear. You will know what I have done, what is pending and what needs your decision. Confidentiality is not a feature of my work. It is the condition of it.",
  ],
  quickFacts: [
    { label: "Role", value: "Legal VA / Executive Assistant" },
    { label: "Based in", value: "Abuja, Nigeria (remote)" },
    { label: "Working hours", value: "Mon–Fri, 08:00–18:00 WAT / CET" },
    { label: "Languages", value: "English (fluent) · [REPLACE: French, basic]" },
    { label: "Response time", value: "Within 2 business hours" },
    { label: "Tools", value: "PracticePanther, Microsoft 365, Google Workspace" },
  ],
  confidentiality: {
    heading: "How I protect your confidentiality",
    points: [
      "NDA signed before any file is opened.",
      "GDPR-aware handling of personal and client data.",
      "Secure file sharing only through your approved platforms.",
      "No client data stored on personal devices.",
      "Two-factor authentication on every account I use.",
      "Access removed and confirmed at the end of an engagement.",
    ],
  },
};

/* ---------- Credentials ---------- */
export const credentials = {
  practicePanther: {
    name: "PracticePanther Certified Partner",
    status: "Certified" as const,
    issued: "[REPLACE: Month Year]",
    summary:
      "I set up and run matters, billing, time entries, client portals and automated workflows in PracticePanther.",
    verifyUrl: "#", // [REPLACE] link to your credential / badge page
    // CERTIFICATE: put an image (jpg/png) or PDF in /public/certificates and write its path here.
    certificate: "", // [REPLACE] e.g. "/certificates/practicepanther.jpg"
  },
  clio: {
    name: "Clio Certified",
    status: "Certified" as const,
    issued: "[REPLACE: Month Year]",
    summary: "I manage matters, calendars, documents, time entries and billing in Clio.",
    verifyUrl: "#", // [REPLACE] link to your Clio credential
    certificate: "", // [REPLACE] e.g. "/certificates/clio.jpg"
  },
  myCase: {
    name: "MyCase Certified",
    status: "Certified" as const,
    issued: "[REPLACE: Month Year]",
    summary: "I run matters, calendars, documents, client communication and billing in MyCase.",
    verifyUrl: "#", // [REPLACE] link to your MyCase credential
    certificate: "", // [REPLACE] e.g. "/certificates/mycase.jpg"
  },
  tools: [
    "PracticePanther",
    "Clio",
    "MyCase",
    "Microsoft 365",
    "Google Workspace",
    "Zoom",
    "Teams",
    "DocuSign",
    "Adobe Acrobat",
    "Calendly",
    "Slack",
    "[ADD MORE]",
  ],
};

/* ---------- Services ---------- */
export type IconName =
  | "calendar" | "document" | "folder" | "clock" | "envelope" | "shield"
  | "scales" | "globe" | "seal" | "quote" | "arrow" | "download" | "external";

export const services: { icon: IconName; title: string; outcome: string }[] = [
  { icon: "calendar", title: "Calendar & deadline management", outcome: "No missed limitation dates, hearings or filing windows." },
  { icon: "document", title: "Document drafting & formatting", outcome: "Letters and drafts that match your house style first time." },
  { icon: "folder", title: "Case & matter management", outcome: "Every matter current, complete and easy to hand over." },
  { icon: "envelope", title: "Client intake & correspondence", outcome: "New clients onboarded and answered within a business day." },
  { icon: "clock", title: "Time tracking & billing support", outcome: "Billable hours captured and invoices out on schedule." },
  { icon: "scales", title: "Research & file organization", outcome: "Sources gathered, summarised and filed where you expect them." },
];

/* ---------- Experience ---------- */
// Confidential clients can be anonymised, e.g. "Mid-size UK litigation firm".
export const experience = [
  {
    org: "[REPLACE] Mid-size UK litigation firm",
    type: "Law firm",
    country: "United Kingdom",
    years: "2023 – Present",
    role: "Legal Virtual Assistant to two partners",
    outcomes: ["Cut scheduling conflicts by 40%", "Managed diaries for 120+ live matters", "Reduced invoice turnaround from 10 to 3 days"],
  },
  {
    org: "[REPLACE] Barristers' chambers",
    type: "Chambers",
    country: "Ireland",
    years: "2022 – 2023",
    role: "Remote clerk support",
    outcomes: ["Coordinated 300+ hearing bookings without a clash", "Built a shared brief-tracking register"],
  },
  {
    org: "[REPLACE] Human-rights NGO",
    type: "NGO legal team",
    country: "Netherlands",
    years: "2021 – 2022",
    role: "Executive & research assistant",
    outcomes: ["Organised 2,000+ case documents into a searchable archive", "Prepared weekly case summaries for counsel"],
  },
  {
    org: "[REPLACE] Corporate legal department",
    type: "In-house counsel",
    country: "Germany",
    years: "2020 – 2021",
    role: "Contract administration assistant",
    outcomes: ["Tracked 450 contract renewals with zero lapses", "Shortened NDA turnaround to 24 hours"],
  },
];

/* ---------- Exhibits (sample work) ---------- */
// file: a PDF in /public/samples. Leave empty ("") to show "Request full sample on enquiry".
export const exhibitCategories = [
  "Correspondence", "Contract draft", "Case summary", "Calendar and docket", "Client intake form", "Research memo",
] as const;
export type ExhibitCategory = (typeof exhibitCategories)[number];

export const exhibits: { id: string; title: string; category: ExhibitCategory; description: string; tools: string[]; file: string }[] = [
  { id: "A", title: "Client update letter", category: "Correspondence", description: "Drafted a plain-English case update for a commercial client from partner notes.", tools: ["Microsoft Word"], file: "/samples/exhibit-a-client-letter.pdf" },
  { id: "B", title: "Services agreement draft", category: "Contract draft", description: "Formatted a services agreement to house style and built the defined-terms schedule.", tools: ["Word", "Adobe Acrobat"], file: "" },
  { id: "C", title: "Matter chronology", category: "Case summary", description: "Condensed 180 pages of correspondence into a two-page dated chronology.", tools: ["Excel", "Word"], file: "" },
  { id: "D", title: "Quarterly docket", category: "Calendar and docket", description: "Built a colour-coded docket of hearings, limitation dates and filing deadlines.", tools: ["PracticePanther", "Outlook"], file: "" },
  { id: "E", title: "New-client intake sheet", category: "Client intake form", description: "Designed an intake form with conflict-check fields and GDPR consent wording.", tools: ["Google Forms", "PracticePanther"], file: "" },
  { id: "F", title: "Case-law research memo", category: "Research memo", description: "Collected and summarised recent decisions on a procedural point for counsel.", tools: ["Word", "Public databases"], file: "" },
];

/* ---------- Testimonials ---------- */
export const testimonials = [
  { quote: "Farouq took our diary from chaos to calm in a fortnight. I have not double-booked a hearing since.", result: "Zero diary clashes in 12 months", name: "[REPLACE] A. Whitfield", title: "Partner", org: "Litigation firm", country: "United Kingdom" },
  { quote: "Discreet, precise and always a step ahead. Bundles arrive before I think to ask for them.", result: "Bundles ready 48 hours early", name: "[REPLACE] C. O'Brien", title: "Barrister", org: "Dublin chambers", country: "Ireland" },
  { quote: "Our archive was a mess of shared drives. It is now the first place the team looks.", result: "2,000+ documents organised", name: "[REPLACE] M. de Vries", title: "Legal Coordinator", org: "Human-rights NGO", country: "Netherlands" },
  { quote: "Reliable to the hour. Contract renewals simply stopped slipping.", result: "450 renewals, none missed", name: "[REPLACE] J. Keller", title: "Head of Legal", org: "Corporate legal team", country: "Germany" },
];

/* ---------- How I work ---------- */
export const process = [
  { title: "Discovery call", text: "Fifteen minutes to understand your practice and what needs handling." },
  { title: "Onboarding & NDA", text: "We sign an NDA, set access and agree how we communicate." },
  { title: "Trial week", text: "A paid week of real work so you can judge the fit with no long commitment." },
  { title: "Ongoing support", text: "A steady weekly rhythm, with a short summary every Friday." },
];

/* ---------- Contact ---------- */
export const contact = {
  heading: "Open a new matter.",
  sub: "Tell me what you need handled and I'll reply within 24 hours.",
  email: "hello@farouq.example", // [REPLACE]
  linkedin: "https://www.linkedin.com/in/your-profile", // [REPLACE]
  phone: "+234 000 000 0000", // [REPLACE] phone / WhatsApp
  whatsapp: "https://wa.me/2340000000000", // [REPLACE]
  calendly: "https://calendly.com/your-link/15min", // [REPLACE]
  // Shown where the local clock used to be — says nothing about your time zone.
  workingWeek: "Monday to Friday, during European business hours",
  replyPromise: "Replies within 24 hours on working days",
  availability: "Taking on 1–2 new clients from [REPLACE: Month Year].",
  supportTypes: [
    "Calendar & deadline management",
    "Document drafting & formatting",
    "Case & matter management",
    "Client intake & correspondence",
    "Time tracking & billing",
    "Research & file organization",
    "Something else",
  ],
  contactMethods: ["Email", "Phone / WhatsApp", "Video call"],
};

export const footer = {
  note: "Every engagement begins with an NDA.",
};
