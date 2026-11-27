import allcargoGathering from "@/assets/allcargo-team-gathering.webp.asset.json";
import allcargoSalesMeet from "@/assets/allcargo-sales-meet.webp.asset.json";
import allcargoRetreat from "@/assets/allcargo-team-retreat.webp.asset.json";
import chrOfficeTeam from "@/assets/ch-robinson-office-team.webp.asset.json";
import chrEveningEvent from "@/assets/ch-robinson-evening-event.webp.asset.json";
import chrAward from "@/assets/ch-robinson-award-presentation.webp.asset.json";
import chrHandshake from "@/assets/ch-robinson-handshake.webp.asset.json";
import networking from "@/assets/networking-rooftop.webp";

export const contact = {
  location: "Dubai, United Arab Emirates",
  email: "scorpiohary@gmail.com",
  phone: "+971 50 565 6082",
  phoneHref: "tel:+971505656082",
  linkedin: "https://www.linkedin.com/in/hary007/",
};

export const stats = [
  { value: 3, prefix: "", suffix: "", unit: "Decades", label: "Leadership experience in logistics and supply chain." },
  { value: 4, prefix: "", suffix: "", unit: "Startup Operations", label: "Businesses and operations launched from the ground up." },
  { value: 65, prefix: "USD ", suffix: "M", unit: "", label: "Largest annual gross revenue target handled." },
  { value: 85, prefix: "", suffix: "%+", unit: "", label: "Improvement in per-staff productivity through operational process improvements." },
];

export const capabilities = [
  ["P&L Management", "Full regional and departmental P&L responsibility, reported to the board."],
  ["Business Strategy & Budgeting", "Regional strategic roadmaps and budgets designed and delivered."],
  ["Start-up & Turnaround Management", "Operations built from zero and businesses restructured for growth."],
  ["Middle East & Africa Regional Expansion", "Dubai headquarters, Durban and Mombasa corridors, and agency networks."],
  ["Freight Forwarding & 3PL", "Multi-branch forwarding and third-party logistics organisations."],
  ["Project & Exhibition Logistics", "Machinery, infrastructure and complex project cargo movements."],
  ["Key Account Leadership", "Relationships with multinational and strategic accounts."],
  ["Agent & Partner Networks", "Agency networks across the Middle East, Europe and Africa."],
  ["KPI & Process Excellence", "KPIs installed across departments; Six Sigma Green Belt."],
  ["Customs & Regulatory Compliance", "Oversight of risk management and regulatory compliance."],
  ["Cost & Yield Management", "Net-margin and EBIT targets met through disciplined yield control."],
  ["Governance & Board Reporting", "Regional performance reporting to the board."],
  ["Talent Development & Succession Planning", "Building management teams and future leaders."],
] as const;

export type Role = {
  title: string;
  org: string;
  location?: string;
  period: string;
  context?: string;
  points: string[];
  /** Up to four headline contributions shown on the home page; /profile keeps the full list. */
  key?: string[];
  current?: boolean;
};

export const roles: Role[] = [
  {
    title: "Director, Global Forwarding – UAE",
    org: "C.H. Robinson",
    location: "Dubai, UAE",
    period: "January 2025 – Present",
    context: "Director since January 2026. Previously Country General Manager, UAE, from January to December 2025.",
    current: true,
    points: [
      "Led UAE operations, driving revenue growth and profitability.",
      "Received the Best Country Award, SAMA region (2025), achieving all established KPIs for productivity, AGP and service levels.",
      "Played a pivotal role in setting up the RMS division in 2026 to serve a global oil and gas multinational contract.",
      "Leads the UAE organization and management team, including talent development and succession planning.",
      "Oversees operations, financial strategy, risk management and regulatory compliance.",
      "Leads business development into new markets across the Middle East and Africa.",
    ],
    key: [
      "Led UAE operations, driving revenue growth and profitability.",
      "Received the Best Country Award, SAMA region (2025), achieving all established KPIs for productivity, AGP and service levels.",
      "Played a pivotal role in setting up the RMS division in 2026 to serve a global oil and gas multinational contract.",
      "Leads business development into new markets across the Middle East and Africa.",
    ],
  },
  {
    title: "General Manager",
    org: "Allcargo Logistics LLC",
    location: "Dubai, UAE",
    period: "October 2017 – December 2024",
    points: [
      "Joined as a key restructuring team lead.",
      "Grew the business from a single-branch operation into a multi-branch freight forwarding and 3PL organization with 150+ employees.",
      "Helped establish the company as a reputed and competitive market player.",
      "Built the operating platform and led recruitment, finance, operations and logistics management.",
    ],
  },
  {
    title: "Independent Consultant, Logistics & Supply Chain Management",
    org: "GLG Group",
    period: "September 2016 – August 2017",
    points: [
      "Advised investors and equity firms through GLG and AlphaSights on entering the Middle East and Africa logistics market.",
      "Supported two e-commerce startups through formation and bootstrapping.",
      "Established operational excellence standards for client teams.",
    ],
  },
  {
    title: "Managing Director, Middle East & Africa",
    org: "Jacobson Global Logistics (JGL)",
    location: "Dubai, UAE",
    period: "June 2012 – July 2016",
    points: [
      "Established the Dubai business and an agency network across the Middle East, Europe and Africa.",
      "Designed the regional strategic roadmap and budgets.",
      "Reported regional P&L performance to the board.",
      "Led delivery against first-18-month targets of USD 8M gross revenue and USD 0.75M EBIT.",
      "Achieved 80% of Far East trade-lane targets and 80% of KPIs.",
    ],
    key: [
      "Established the Dubai business and an agency network across the Middle East, Europe and Africa.",
      "Designed the regional strategic roadmap and budgets, reporting P&L performance to the board.",
      "Led delivery against first-18-month targets of USD 8M gross revenue and USD 0.75M EBIT.",
      "Achieved 80% of Far East trade-lane targets and 80% of KPIs.",
    ],
  },
  {
    title: "General Manager, Middle East & Africa",
    org: "Seagull Global Logistics",
    location: "Dubai, UAE",
    period: "May 2010 – June 2012",
    points: [
      "Built the regional organization from the ground up, establishing Dubai headquarters and Durban and Mombasa corridors.",
      "Led a team of 25 employees with full regional P&L responsibility.",
      "Managed delivery against 2011 targets of USD 16M gross revenue and USD 1.75M EBIT.",
      "Improved per-staff productivity by 60% through process reviews, contributing to 23% revenue growth.",
      "Achieved 80% of ISC and Far East trade-lane targets and 85% of operational and system KPIs.",
    ],
    key: [
      "Built the regional organization from the ground up, establishing Dubai headquarters and Durban and Mombasa corridors.",
      "Led a team of 25 employees with full regional P&L responsibility.",
      "Managed delivery against 2011 targets of USD 16M gross revenue and USD 1.75M EBIT.",
      "Improved per-staff productivity by 60% through process reviews, contributing to 23% revenue growth.",
    ],
  },
  {
    title: "Ocean Product & Hub Operations Manager",
    org: "Agility Logistics",
    location: "Dubai, UAE",
    period: "November 2005 – April 2010",
    points: [
      "Launched the Dubai Ocean Department and CFS operations from scratch.",
      "Managed 40 employees with departmental P&L responsibility.",
      "Led the 2009 project to open a Jebel Ali Free Zone Container Freight Station, positioning Dubai as an LCL hub for the Middle East and Africa.",
      "Averaged 8% annual volume growth (2005–2009, excluding 2008).",
      "Met the 12% net-margin target and grew TEU by 20%.",
      "Worked toward 2009 targets of USD 45M gross revenue and USD 4M EBIT.",
    ],
    key: [
      "Launched the Dubai Ocean Department and CFS operations from scratch, managing 40 employees with departmental P&L responsibility.",
      "Led the 2009 project to open a Jebel Ali Free Zone Container Freight Station, positioning Dubai as an LCL hub for the Middle East and Africa.",
      "Met the 12% net-margin target and grew TEU by 20%.",
      "Worked toward 2009 targets of USD 45M gross revenue and USD 4M EBIT.",
    ],
  },
];

export const earlier: Role[] = [
  {
    title: "Accountant → Finance Manager → Country Operations Manager",
    org: "Gulf Eagle Services",
    location: "Dubai",
    period: "March 1998 – October 2005",
    points: [
      "Led a 35-person Sea, Air and Road freight division.",
      "Installed KPIs across departments.",
      "Achieved 90% of volume targets and 95%+ KPIs.",
      "Headed corporate finance, management reporting and working-capital controls.",
    ],
  },
  {
    title: "Accounts Analyst",
    org: "Nittany Decision Services",
    period: "June 1996 – November 1997",
    points: ["Managed payables for three US insurers in Chennai.", "Promoted to Billing Analyst within six months."],
  },
  {
    title: "Business Development Executive",
    org: "ITC Limited",
    period: "May 1995 – June 1996",
    points: ["Delivered territory sales targets and premium-segment growth across South India."],
  },
];

export const projects = [
  ["Dubai Metro", "Construction machinery logistics."],
  ["CEMEX", "Cement-plant machinery transportation."],
  ["International Humanitarian Logistics", "US AID relief cargo for earthquake victims in Pakistan and Indonesia."],
  ["Military & Defense Logistics", "Armed-vehicle movements for the US military to Iraq."],
  ["Infrastructure Logistics", "Charter-vessel transportation of transmission-tower components."],
  ["Africa–Asia Trade", "15,000 TEU/year Africa–Asia cross-trade managed through a Dubai traffic control tower."],
] as const;

export const industries = ["Military & Defense", "Chemicals", "Healthcare", "FMCG", "Automotive", "Retail", "Oil & Gas"];

export const education = [
  ["MBA, Leadership & Sustainability", "University of Cumbria, UK", "2013–2015"],
  ["Post-Graduation, Logistics & Supply Chain Management", "XLRI Jamshedpur, India", "2007–2009"],
  ["Bachelor of Commerce", "Calicut University, India", "1992–1995"],
] as const;

export const certifications = [
  "Six Sigma Green Belt — SixSigma USA",
  "Control Enhancement — Agility",
  "Setting Performance Expectations — Agility",
];

export const voice = [
  ["Chartered Member", "The Institute of Logistics and Transport."],
  ["Columnist", "globallogisticsmedia.com"],
  ["Approved Publisher", "LinkedIn"],
  ["Subject Matter Expertise", "Supply chain and sustainability."],
] as const;

export type Photo = {
  src: string;
  company: string;
  alt: string;
  ratio: "portrait" | "landscape";
  w: number;
  h: number;
  /** object-position override so a centre crop keeps the people and the signage. */
  pos?: string;
};

export const photos: Photo[] = [
  { src: allcargoGathering.url, company: "Allcargo", alt: "At work during his time at Allcargo", ratio: "portrait", w: 1024, h: 1200 },
  { src: allcargoSalesMeet.url, company: "Allcargo", alt: "At work during his time at Allcargo", ratio: "portrait", w: 1141, h: 1200 },
  { src: allcargoRetreat.url, company: "Allcargo", alt: "At work during his time at Allcargo", ratio: "portrait", w: 900, h: 1200 },
  { src: chrOfficeTeam.url, company: "C.H. Robinson", alt: "At work during his time at C.H. Robinson", ratio: "portrait", w: 675, h: 1200, pos: "center 40%" },
  { src: chrEveningEvent.url, company: "C.H. Robinson", alt: "At work during his time at C.H. Robinson", ratio: "landscape", w: 1200, h: 876 },
  { src: chrAward.url, company: "C.H. Robinson", alt: "At work during his time at C.H. Robinson", ratio: "landscape", w: 1200, h: 1103, pos: "center 38%" },
  { src: chrHandshake.url, company: "C.H. Robinson", alt: "At work during his time at C.H. Robinson", ratio: "landscape", w: 1200, h: 733, pos: "38% center" },
  { src: networking, company: "Industry Network", alt: "Networking with industry contacts at an evening gathering", ratio: "landscape", w: 1400, h: 1050 },
];
