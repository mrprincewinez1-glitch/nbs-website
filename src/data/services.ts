export type DivisionId =
  | "business-advisory"
  | "sales-growth"
  | "ai-digital"
  | "learning";

export type Service = {
  division: DivisionId;
  name: string;
  description: string;
};

/**
 * Master service list. Division pages and homepage summaries read from here,
 * so adding or renaming a service only requires one edit.
 */
export const services: Service[] = [
  // 01 — Business Advisory
  {
    division: "business-advisory",
    name: "Business assessment",
    description:
      "A structured review of how the business operates, where performance is constrained and what should happen next.",
  },
  {
    division: "business-advisory",
    name: "Business consulting",
    description:
      "Practical advisory support on prioritisation, operating models and growth decisions.",
  },
  {
    division: "business-advisory",
    name: "Growth strategy",
    description:
      "A clear view of where growth can come from, what it requires and how progress will be measured.",
  },
  {
    division: "business-advisory",
    name: "Business process assessment",
    description:
      "Mapping how work actually flows across teams, hand-offs and customer touchpoints.",
  },
  {
    division: "business-advisory",
    name: "Operational improvement",
    description:
      "Removing friction, clarifying ownership and redesigning routines that slow delivery.",
  },
  {
    division: "business-advisory",
    name: "Technology adoption assessment",
    description:
      "Evaluating whether a technology investment is appropriate, affordable and adoptable.",
  },
  {
    division: "business-advisory",
    name: "Digital transformation planning",
    description:
      "Sequencing digital change into realistic phases with clear priorities and dependencies.",
  },

  // 02 — Sales & Growth Systems
  {
    division: "sales-growth",
    name: "Sales development",
    description:
      "Designing the roles, stages, materials and routines that make selling repeatable.",
  },
  {
    division: "sales-growth",
    name: "Outsourced sales",
    description:
      "Agreed sales activity and campaign execution delivered alongside your internal team.",
  },
  {
    division: "sales-growth",
    name: "Lead generation",
    description:
      "Building a steady flow of relevant prospects through focused outreach channels.",
  },
  {
    division: "sales-growth",
    name: "Prospect research",
    description:
      "Understanding target accounts, buying roles and triggers before outreach begins.",
  },
  {
    division: "sales-growth",
    name: "Lead qualification",
    description:
      "A consistent way to separate serious opportunities from low-fit enquiries.",
  },
  {
    division: "sales-growth",
    name: "Sales campaign execution",
    description:
      "Planning, running and reviewing targeted campaigns with clear ownership.",
  },
  {
    division: "sales-growth",
    name: "Sales pipeline development",
    description:
      "A visible pipeline with defined stages, exit criteria and follow-up discipline.",
  },
  {
    division: "sales-growth",
    name: "CRM-supported sales operations",
    description:
      "Configuring and using CRM workflows so teams can act on reliable information.",
  },
  {
    division: "sales-growth",
    name: "Customer retention support",
    description:
      "Structured follow-up, account care and feedback routines that protect relationships.",
  },
  {
    division: "sales-growth",
    name: "Sales team training",
    description:
      "Practical coaching for prospecting, qualification, communication and pipeline management.",
  },

  // 03 — AI & Digital Engineering
  {
    division: "ai-digital",
    name: "AI agents",
    description:
      "Task-focused agents for research, qualification, enquiry handling and workflow coordination.",
  },
  {
    division: "ai-digital",
    name: "AI business assistants",
    description:
      "Assistants grounded in approved business knowledge, documents and operating rules.",
  },
  {
    division: "ai-digital",
    name: "AI sales automation",
    description:
      "Automating repetitive research and follow-up steps while keeping people in control of relationships.",
  },
  {
    division: "ai-digital",
    name: "Intelligent workflow automation",
    description:
      "Connecting triggers, decisions, approvals and actions across the tools a team already uses.",
  },
  {
    division: "ai-digital",
    name: "Document intelligence",
    description:
      "Extracting, validating and routing information from forms, invoices and business documents.",
  },
  {
    division: "ai-digital",
    name: "AI-powered business applications",
    description:
      "Purpose-built tools that apply AI inside a specific business process.",
  },
  {
    division: "ai-digital",
    name: "Business websites",
    description:
      "Fast, credible websites designed around clear positioning and business enquiries.",
  },
  {
    division: "ai-digital",
    name: "Web applications",
    description:
      "Secure browser-based tools for customers, partners or internal teams.",
  },
  {
    division: "ai-digital",
    name: "CRM implementation",
    description:
      "Selecting, configuring and embedding a CRM around the way the business actually sells.",
  },
  {
    division: "ai-digital",
    name: "System integrations",
    description:
      "Moving data reliably between applications so teams stop re-entering the same information.",
  },
  {
    division: "ai-digital",
    name: "Digital platforms",
    description:
      "Connected digital foundations that can grow as products, services and volumes change.",
  },

  // 04 — Learning & Development
  {
    division: "learning",
    name: "Corporate sales training",
    description:
      "Team programmes built around your market, offer and sales process.",
  },
  {
    division: "learning",
    name: "Prospecting and customer acquisition",
    description:
      "Practical habits for finding, approaching and converting the right customers.",
  },
  {
    division: "learning",
    name: "Sales operations training",
    description:
      "Planning, reporting and pipeline discipline that make sales activity easier to manage.",
  },
  {
    division: "learning",
    name: "CRM training",
    description:
      "Role-based sessions so teams capture clean data and use CRM as a working tool.",
  },
  {
    division: "learning",
    name: "AI awareness",
    description:
      "A grounded introduction to what modern AI can do, where it fails and how to use it sensibly.",
  },
  {
    division: "learning",
    name: "Workplace AI productivity",
    description:
      "Practical use of AI tools for drafting, research, summarising, planning and everyday tasks.",
  },
  {
    division: "learning",
    name: "Practical AI tools training",
    description:
      "Hands-on labs using approved tools on realistic workplace tasks.",
  },
  {
    division: "learning",
    name: "Responsible AI adoption",
    description:
      "Guidance on verification, data privacy, human oversight and appropriate use.",
  },
];

export const getDivisionServices = (division: DivisionId): Service[] =>
  services.filter((service) => service.division === division);
