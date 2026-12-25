import { getDivisionServices, type DivisionId } from "./services";

export type DivisionAccent = "teal" | "blue" | "coral" | "slate";

export type Division = {
  id: DivisionId;
  number: string;
  name: string;
  shortName: string;
  slug: `/solutions/${DivisionId}`;
  tagline: string;
  summary: string;
  positioning: string;
  problems: string[];
  capabilities: string[];
  accent: DivisionAccent;
  ctaLabel: string;
};

const capabilityNames = (id: DivisionId): string[] =>
  getDivisionServices(id).map((service) => service.name);

export const divisions: Division[] = [
  {
    id: "business-advisory",
    number: "01",
    name: "Business Advisory",
    shortName: "Advisory",
    slug: "/solutions/business-advisory",
    tagline: "Clarity before investment.",
    summary:
      "We start with how the business actually works, including its goals, bottlenecks, customers and systems, before recommending what to change.",
    positioning: "Understand the business before recommending the solution.",
    problems: [
      "Growth priorities are unclear",
      "Processes depend on workarounds",
      "Technology spending lacks a business case",
    ],
    capabilities: capabilityNames("business-advisory"),
    accent: "teal",
    ctaLabel: "Request a Business Assessment",
  },
  {
    id: "sales-growth",
    number: "02",
    name: "Sales & Growth Systems",
    shortName: "Sales & Growth",
    slug: "/solutions/sales-growth",
    tagline: "Make customer acquisition repeatable.",
    summary:
      "We help businesses design and run structured sales operations, from research and prospecting to qualification, pipeline management and retention.",
    positioning:
      "Build structured systems that help businesses acquire, manage and retain customers.",
    problems: [
      "Leads are inconsistent or poorly qualified",
      "Follow-up depends on memory",
      "Pipeline activity is hard to see",
    ],
    capabilities: capabilityNames("sales-growth"),
    accent: "blue",
    ctaLabel: "Discuss Your Sales Objectives",
  },
  {
    id: "ai-digital",
    number: "03",
    name: "AI & Digital Engineering",
    shortName: "AI & Digital",
    slug: "/solutions/ai-digital",
    tagline: "Intelligent systems, engineered around the work.",
    summary:
      "We design and build AI agents, automations, applications and integrations that connect to real workflows, with human oversight where it matters.",
    positioning: "Apply intelligent technology to real business problems.",
    problems: [
      "Manual work slows response and growth",
      "Data is trapped across disconnected tools",
      "AI interest lacks a practical starting point",
    ],
    capabilities: capabilityNames("ai-digital"),
    accent: "coral",
    ctaLabel: "Explore an AI Solution",
  },
  {
    id: "learning",
    number: "04",
    name: "Learning & Development",
    shortName: "Learning",
    slug: "/solutions/learning",
    tagline: "Build the capability to sustain the change.",
    summary:
      "We prepare teams to use new systems and technology confidently through practical, role-relevant sales and AI training.",
    positioning:
      "Prepare people and organisations to work more effectively with modern business systems and technology.",
    problems: [
      "New tools are adopted unevenly",
      "Sales teams lack a shared method",
      "AI use happens without guardrails",
    ],
    capabilities: capabilityNames("learning"),
    accent: "slate",
    ctaLabel: "Enquire About Training",
  },
];

export const getDivision = (id: DivisionId): Division => {
  const division = divisions.find((item) => item.id === id);
  if (!division) throw new Error(`Unknown division: ${id}`);
  return division;
};
