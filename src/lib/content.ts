/* All text and links below are copied from https://www.infinityarthvishva.com/ without rewording. */

export const SITE = "https://www.infinityarthvishva.com";

const product = (slug: string) => `${SITE}/products/${slug}`;
const page = (slug: string) => `${SITE}/page/${slug}`;

export type Link = { label: string; href: string };

export const productMenu: { title: string; links: Link[] }[] = [
  {
    title: "Loans",
    links: [
      ["Home Loan", "home-loan"],
      ["Personal Loan", "personal-loan"],
      ["Business Loan", "business-loan"],
      ["Mortgage Loan", "mortgage-loan"],
      ["SME Loan", "sme"],
      ["Education Loan", "education-loan"],
      ["Vehicle Loan", "vehicle-loan"],
      ["Loan Against Securities", "loan-against-securities"],
      ["Credit cards", "credit-card"],
      ["Loan Against Mutual Funds", "loan-against-mf"],
    ].map(([label, slug]) => ({ label, href: product(slug) })),
  },
  { title: "Mutual Fund", links: [{ label: "Mutual Fund", href: product("mutual-funds") }] },
  {
    title: "Investments",
    links: [
      ["PMS", "pms/"],
      ["AIF", "aif/"],
      ["MLD", "mld/"],
      ["Fixed Deposit", "FD"],
      ["Bonds", "bonds"],
      ["NCD", "NCD"],
      ["NPS", "nps"],
    ].map(([label, slug]) => ({ label, href: product(slug) })),
  },
  { title: "Real Estate", links: [{ label: "Real Estate", href: product("RealEstate") }] },
  { title: "Unlisted", links: [{ label: "Unlisted", href: product("unlisted") }] },
];

export const calculators: Link[] = [
  ["EMI Calculator", "emi"],
  ["SIP Calculator", "sip"],
  ["SIP Vs EMI", "sipVsEmi"],
  ["Home Loan Calculator", "homeloan"],
  ["Personal Loan Calculator", "personalloan"],
  ["Business Loan Calculator", "businessloan"],
  ["FD Calculator", "fd"],
  ["CI Calculator", "CompoundInterest"],
  ["PPF Calculator", "ppf-epf"],
  ["Income Tax Calculator", "incometax"],
].map(([label, slug]) => ({ label, href: page(slug) }));

export const menu: { label: string; href: string; badge?: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: page("about") },
  { label: "Product", href: "#services" },
  { label: "Media Center", href: page("event") },
  { label: "Cibil Check", href: page("cibil"), badge: "FREE" },
  { label: "Calculator", href: page("emi") },
  { label: "Compare Products", href: page("compare") },
  { label: "Careers", href: page("careers") },
  { label: "Contact Us", href: "#contact" },
];

export const hero = {
  title: "Your Financial Success Is Our Priority",
  brand: "Infinity Arthvishva",
  before: "At ",
  after:
    ", we are dedicated to helping you navigate the complexities of finance with confidence and clarity. Let's build your path to success together.",
};

/* From https://www.infinityarthvishva.com/page/about ("About Us" and "Our Vision"), without rewording.
   The "Long-Term Strategy" step is left out on request. */
export const about = {
  title: "About Us",
  brand: "Infinity Arthvishva",
  intro: [
    {
      before: "At ",
      after:
        ", we believe that your financial success is our true achievement. We are a one-stop financial advisory firm offering end-to-end solutions in loans, investments, and wealth management. With a strong foundation of trust, expertise, and innovation, we strive to simplify finance and empower individuals and businesses to achieve their goals with confidence.",
    },
    {
      before: "",
      after:
        "At Infinity Arthvishva, we don't just manage finances, we build lasting relationships and craft infinite possibilities for your financial future.",
    },
  ],
  visionTitle: "Our Vision",
  visionLink: page("about"),
  vision:
    ", aims to seamlessly integrate advanced financial intelligence into everyday life, empowering families across India to achieve stability, growth, and prosperity.",
  steps: [
    { title: "Strategic Approach", text: "We deliver innovative loan and investment solutions that align with your goals." },
    { title: "Growth-Oriented Vision", text: "We create tailored strategies that help you expand your financial horizon." },
    { title: "Long-Term Strategy", text: "Our plans focus on sustainable financial growth and lasting security." },
  ],
  award: { image: "/img/et-award.png", alt: "ET Business Awards Certificate", caption: "🏆 Winner at ET Business Awards 2025, Pune" },
};

export const offers = [
  {
    icon: "shield",
    title: "Finance",
    description: "Comprehensive loan solutions for all your financial needs.",
    items: [
      ["Home Loan", "home-loan"],
      ["Personal Loan", "personal-loan"],
      ["Business Loan", "business-loan"],
      ["SME Loan", "sme"],
      ["Mortgage Loan", "mortgage-loan"],
      ["Education Loan", "education-loan"],
      ["Vehicle Loan", "vehicle-loan"],
      ["Credit Card", "credit-card"],
      ["Loan Against Securities", "loan-against-securities"],
      ["Loan Against Mutual Funds", "loan-against-mf"],
    ].map(([label, slug]) => ({ label, href: product(slug) })),
  },
  {
    icon: "trend",
    title: "Investments",
    description: "Strategic investment options to grow your wealth.",
    items: [
      ["Mutual Funds", "mutual-funds"],
      ["Unlisted", "unlisted"],
      ["PMS", "pms"],
      ["AIF", "aif"],
      ["MLD", "mld"],
      ["NCD Bonds", "NCD"],
      ["Fixed Deposits", "FD"],
      ["Real Estate", "RealEstate"],
      ["Bonds", "bonds"],
    ].map(([label, slug]) => ({ label, href: product(slug) })),
  },
] as const;

export const groupCompany = {
  name: "Infinity Arthvishva Group Private Limited",
  details: [
    { label: "CIN NUMBER", value: "U70200PN2026PTC252411" },
    { label: "GST STATUS", value: "Under Process" },
  ],
};

export const companies = [
  {
    tag: "ADVISORY",
    icon: "trend",
    name: "Infinity Arthvishva Advisory Private Limited",
    details: [
      { label: "CIN", value: "U66190PN2025PTC238981" },
      { label: "GST STATUS", value: "27AAICI0723K1ZJ" },
    ],
  },
  {
    tag: "MUTUAL FUND",
    icon: "pie",
    name: "Infinity Arthvishva Mutual Fund Distributor LLP",
    details: [
      { label: "LLPIN ID", value: "ACP-0126" },
      { label: "ARN CODE", value: "347839" },
      { label: "GST STATUS", value: "27AALFI4941B1ZH" },
    ],
  },
  {
    tag: "FINANCE",
    icon: "rupee",
    name: "Infinity Arthvishva Finance Private Limited",
    details: [
      { label: "CIN", value: "U64990PN2026PTC253870" },
      { label: "GST STATUS", value: "27AAICI7944N1ZS" },
    ],
  },
  {
    tag: "WEALTH",
    icon: "briefcase",
    name: "Infinity Arthvishva Wealth Private Limited",
    details: [
      { label: "CIN", value: "U6619OPN2026PTC253222" },
      { label: "APRN", value: "09983" },
      { label: "GST STATUS", value: "27AAICI7607J1Z8" },
    ],
  },
] as const;

/* The latest three Business Events on https://www.infinityarthvishva.com/page/event (Media Center), copied 4 Dec 2026. */
export const news = {
  label: "Media Center",
  title: "Moments & Milestones",
  note: "Explore the milestones, success stories, and dynamic business events that define the journey of Infinity Arthvishva.",
  link: page("event"),
  category: "Business Events",
  items: [
    { art: "/theme-test/news-card-art.png", title: "Hyderabad Business Event", text: "Connecting leaders, driving growth and success", date: "Jul 8, 2026" },
    { art: "/theme-test/news-thumb-2.jpg", title: "Sangli Business Event", text: "Meeting success, exceeding goals", date: "Jan 20, 2026" },
    { art: "/theme-test/approach-2.jpg", title: "Kolkata Business Event", text: "A successful day of ideas and inspiration", date: "Nov 21, 2025" },
  ],
};

/* "Board Team Members" on https://www.infinityarthvishva.com/page/about, with their photos from that page. */
export const board = {
  title: "Board Team Members",
  note: "Meet our dedicated core team driving strategic growth and excellence",
  link: page("about"),
  members: [
    {
      photo: "/img/team/mantri-lead.webp",
      name: "Mr. Suhas Mantri",
      role: "Advisory Board Member - Infinity Arthvishva Group",
      text: "A renowned real estate developer, business leader, and philanthropist with a legacy of excellence.",
    },
    {
      photo: "/img/team/dixit.webp",
      name: "Mrs. Rupali Dixit",
      role: "Director",
      text: "Banking and Finance Professional with 22+ years of experience in MSME Finance, Retail Assets, Working Capital, and LAP.",
    },
    {
      photo: "/img/team/joshi.webp",
      name: "Dr. Ravindra Joshi",
      role: "Research Head",
      text: "25+ years of experience in equity research and financial market analysis.",
    },
    {
      photo: "/img/team/deshpande.webp",
      name: "Mrs. Triveni Deshpande",
      role: "Director - Business Manager",
      text: "30+ years in business management, finance, IT with expertise in operations and strategic growth.",
    },
    {
      photo: "/img/team/krishna.webp",
      name: "Mr. K Krishna",
      role: "Telangana State Director",
      text: "18+ years of banking expertise in strategic growth and business expansion.",
    },
  ],
};

export const partnerStats = [
  { icon: "users", art: "/theme-test/value-4.jpg", title: "Trusted Partnerships", value: 3200, caption: "Active DSA & Partners" },
  { icon: "building", art: "/theme-test/mile-rocket.jpg", title: "Pan India Presence", value: 40, caption: "Branches Across India" },
  { icon: "pin", art: "/theme-test/value-2.jpg", title: "Cities Covered", value: 156, caption: "Across India" },
] as const;

export const contact = {
  phone: "1800-532-7600",
  phoneHref: "tel:18005327600",
  hours: "Mon-Sat, 9 AM - 6 PM",
  email: "info@infinityarthvishva.com",
  reply: "Response within 24 hours",
  address: "Shivajinagar, Pune, Maharashtra 411016",
};

export const apps = {
  play: "https://play.google.com/store/apps/details?id=com.infinityarth.infi_world&pli=1",
  ios: "https://apps.apple.com/us/app/infi-world/id6762125519",
};

export const footer = {
  about:
    "We are a leading financial advisory firm providing comprehensive solutions across loans and investments. Your financial success is our mission.",
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: page("about") },
    { label: "Services", href: "#services" },
    { label: "Contact Us", href: "#contact" },
  ],
  services: ["Finance & Loans", "Investments & Wealth", "Portfolio Management", "Mutual Funds", "Demat Services"],
  privacy: page("privacypolicy"),
  terms: page("termsconditions"),
};

export const socials = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/share/17getCdK5b/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/infinity_arthvishva_official/" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/infinity-arthvishva-b4aa583aa/" },
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/channel/UCo51iOv3JuNNfBubF-yx2sw" },
] as const;
