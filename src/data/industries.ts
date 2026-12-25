import type { DivisionId } from "./services";

export type Industry = {
  id: string;
  name: string;
  challenge: string;
  detail: string;
  possibleSolutions: string[];
  divisions: DivisionId[];
};

export const industries: Industry[] = [
  {
    id: "insurance",
    name: "Insurance",
    challenge: "Documents, renewals and follow-up shape the customer experience.",
    detail:
      "Policy servicing, claims handling and renewals involve repeated document checks and time-sensitive communication. Small delays or missed follow-ups quickly become customer trust issues.",
    possibleSolutions: [
      "Document intelligence for forms and claims paperwork",
      "Workflow automation for renewals and follow-ups",
      "CRM-supported sales and service routines",
    ],
    divisions: ["business-advisory", "sales-growth", "ai-digital"],
  },
  {
    id: "telecommunications",
    name: "Telecommunications",
    challenge: "Large customer bases need consistent sales and service workflows.",
    detail:
      "High volumes make it easy for enquiries, escalations and retention opportunities to fall between teams. Consistency matters more than individual heroics.",
    possibleSolutions: [
      "Customer enquiry assistants with human escalation",
      "Lead routing and CRM workflow design",
      "Sales operations and service training",
    ],
    divisions: ["sales-growth", "ai-digital", "learning"],
  },
  {
    id: "retail-commerce",
    name: "Retail & Commerce",
    challenge: "Footfall and online visits do not automatically become repeat custom.",
    detail:
      "Customer interest often disappears after a first interaction. Without simple follow-up, customer data and retention routines, growth depends on constantly finding new buyers.",
    possibleSolutions: [
      "Customer follow-up automation and retention journeys",
      "Sales and customer-service process design",
      "Practical CRM and AI productivity training",
    ],
    divisions: ["sales-growth", "ai-digital", "learning"],
  },
  {
    id: "professional-services",
    name: "Professional Services",
    challenge: "Expertise does not scale without clear client and delivery systems.",
    detail:
      "Busy practitioners often carry sales, delivery and administration at once. Enquiry handling, proposals and client updates become inconsistent as demand grows.",
    possibleSolutions: [
      "Enquiry qualification and proposal workflows",
      "Business process assessment and improvement",
      "Knowledge assistants for approved internal information",
    ],
    divisions: ["business-advisory", "sales-growth", "ai-digital"],
  },
  {
    id: "education",
    name: "Education",
    challenge: "Enquiries, admissions and alumni relationships need structure.",
    detail:
      "Prospective students and parents expect timely, accurate responses across several channels. Administrative teams often re-enter the same information in multiple places.",
    possibleSolutions: [
      "Enquiry assistants and admissions workflow automation",
      "CRM implementation for prospective-student follow-up",
      "Staff AI awareness and productivity training",
    ],
    divisions: ["sales-growth", "ai-digital", "learning"],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    challenge: "Bookings, guest follow-up and reviews shape revenue.",
    detail:
      "Guest experience starts before arrival and continues after departure. Manual coordination across bookings, events and feedback creates avoidable gaps.",
    possibleSolutions: [
      "Guest enquiry and booking support workflows",
      "Customer retention and feedback routines",
      "Business assessment for service operations",
    ],
    divisions: ["business-advisory", "sales-growth", "ai-digital"],
  },
  {
    id: "logistics",
    name: "Logistics",
    challenge: "Coordination breaks when information lives in different places.",
    detail:
      "Operations depend on timely status updates across customers, drivers and internal teams. Re-keying data and chasing updates consumes time and hides exceptions.",
    possibleSolutions: [
      "System integration and notification workflows",
      "Document and proof-of-delivery processing",
      "Operational process assessment and improvement",
    ],
    divisions: ["business-advisory", "ai-digital", "learning"],
  },
  {
    id: "real-estate",
    name: "Real Estate",
    challenge: "Long consideration cycles reward disciplined lead follow-up.",
    detail:
      "Property enquiries often arrive through several channels and take weeks or months to convert. Without clear ownership and follow-up, serious prospects go quiet.",
    possibleSolutions: [
      "Lead qualification and CRM pipeline design",
      "Prospect research and targeted outreach",
      "Follow-up automation with human handover",
    ],
    divisions: ["sales-growth", "ai-digital", "business-advisory"],
  },
  {
    id: "smes",
    name: "SMEs & Growing Businesses",
    challenge: "Ambition often outpaces internal systems.",
    detail:
      "Growing businesses commonly rely on founder memory, spreadsheets and informal coordination. The same flexibility that helped them start begins to slow them down.",
    possibleSolutions: [
      "Affordable, phased business assessment",
      "Practical sales and CRM foundations",
      "Focused automation of high-friction tasks",
    ],
    divisions: ["business-advisory", "sales-growth", "ai-digital", "learning"],
  },
];
