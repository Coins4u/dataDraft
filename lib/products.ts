export type ProductTier = {
  id: number;
  slug: string;
  name: string;
  price: string;
  paypalLink: string;
  audience: string;
  description: string;
  deliverables: string[];
  outcome: string;
};

export const BRAND_NAME = "DataDraft Solutions";

export const productTiers: ProductTier[] = [
  {
    id: 1,
    slug: "budget-insight-pro",
    name: "Starter Pack",
    price: "€14.32",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/901e29dffbb68-0000011081894",
    audience: "Early-stage operators and founders building financial discipline.",
    description:
      "A professional Excel-based budgeting and cash flow system designed to track business expenses and monitor monthly financial health.",
    deliverables: [
      "Budget tracker template",
      "Expense categorization framework",
      "Monthly variance analysis sheet",
    ],
    outcome: "Gain tighter budget control with faster monthly decision cycles.",
  },
  {
    id: 2,
    slug: "freelancer-compliance-kit",
    name: "Elite Vault",
    price: "€25.86",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/7678ac16efaa2-0000011081908",
    audience: "Freelancers and solo consultants managing tax and legal readiness.",
    description:
      "A high-level security hardening toolkit featuring automated scripts to secure Windows environments and ensure data compliance.",
    deliverables: [
      "Invoice and revenue log",
      "Tax reserve planning model",
      "Quarterly compliance checklist",
    ],
    outcome: "Reduce compliance risk and save time on finance administration.",
  },
  {
    id: 3,
    slug: "strategic-business-modeler",
    name: "Business Suite",
    price: "€37.31",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/0f106d2836390-0000011081927",
    audience: "Founders validating offers, pricing, and growth assumptions.",
    description:
      "A comprehensive financial modeling suite for small businesses, including profitability testing and strategic KPI planning templates.",
    deliverables: [
      "Unit economics calculator",
      "Scenario simulation workbook",
      "Strategic assumptions register",
    ],
    outcome: "Clarify which business model levers drive sustainable growth.",
  },
  {
    id: 4,
    slug: "project-intelligence-dashboard",
    name: "Enterprise Ledger",
    price: "€49.12",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/169882f5fee94-0000011081947",
    audience: "Teams managing project delivery and operational performance.",
    description:
      "A robust SQL-based data architecture for managing complex business ledgers, inventory, and cross-departmental records.",
    deliverables: [
      "Project KPI dashboard",
      "Timeline and dependency tracker",
      "Delivery risk heatmap",
    ],
    outcome: "Improve delivery visibility and reduce execution bottlenecks.",
  },
  {
    id: 5,
    slug: "high-stakes-pitch-deck",
    name: "Pro Dashboard Access",
    price: "€24.89",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/e9c58afbe7b1d-0000011081955",
    audience: "Founders preparing investor, lender, or board-level presentations.",
    description:
      "Full source code for a responsive, React-based Business Intelligence dashboard for visualizing key performance metrics.",
    deliverables: [
      "Investor-ready slide structure",
      "Financial narrative template",
      "Data-backed positioning prompts",
    ],
    outcome: "Present opportunities with greater credibility and conversion potential.",
  },
  {
    id: 6,
    slug: "growth-finance-forecasting-models",
    name: "Growth Bundle",
    price: "€36.49",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/eb8edc545c436-0000011081963",
    audience: "SMEs and startups scaling operations and capital planning.",
    description:
      "A curated collection of market datasets and analytical models for forecasting revenue and identifying consumer growth trends.",
    deliverables: [
      "12 to 24 month financial forecast",
      "Cash runway stress-test module",
      "Growth scenario planning tabs",
    ],
    outcome: "Make high-growth finance decisions with stronger forecasting confidence.",
  },
  {
    id: 7,
    slug: "enterprise-operations-framework",
    name: "Premium Toolkit",
    price: "€46.65",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/91f09f9f835ee-0000011081974",
    audience: "Operational leaders standardizing systems across teams.",
    description:
      "A master library of Python-based analytical scripts for advanced data cleaning, visualization, and automated reporting.",
    deliverables: [
      "Operations KPI architecture",
      "Process governance templates",
      "Cross-functional review cadence toolkit",
    ],
    outcome: "Scale operations with consistency, speed, and performance control.",
  },
  {
    id: 8,
    slug: "the-intelligence-vault",
    name: "Ultimate Data Infrastructure",
    price: "€69.09",
    paypalLink:
      "https://datadraft.mysellauth.com/checkout/3e348853d0030-0000011082013",
    audience: "Teams wanting a complete strategic and financial template library.",
    description:
      "A lifetime access bundle of our complete library, including cloud architecture blueprints, database models, and deployment scripts.",
    deliverables: [
      "Full tier library access",
      "Priority update releases",
      "Consolidated implementation guide",
    ],
    outcome: "Equip your organization with a complete data intelligence stack.",
  },
];

export function getProductBySlug(slug: string) {
  return productTiers.find((product) => product.slug === slug);
}
