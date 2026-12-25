export type TrainingTrack = {
  number: string;
  id: "sales" | "ai";
  title: string;
  description: string;
  topics: string[];
  accent: "blue" | "teal";
};

export const trainingTracks: TrainingTrack[] = [
  {
    number: "01",
    id: "sales",
    title: "Sales & Business Development",
    description:
      "Practical capability for teams that need a shared method for finding, qualifying, winning and keeping customers.",
    topics: [
      "Prospecting & customer acquisition",
      "Lead qualification",
      "Customer communication",
      "Objection handling & negotiation",
      "Customer retention",
      "CRM usage & sales reporting",
    ],
    accent: "blue",
  },
  {
    number: "02",
    id: "ai",
    title: "AI Awareness & Workplace Productivity",
    description:
      "Grounded, hands-on training that helps people use modern AI tools usefully, carefully and with appropriate scepticism.",
    topics: [
      "AI fundamentals & generative AI",
      "Prompting for everyday work",
      "Research & productivity workflows",
      "AI limitations & verification",
      "Responsible AI use",
      "Data privacy awareness",
    ],
    accent: "teal",
  },
];

export const trainingFormats = [
  "Leadership briefing",
  "Team workshop",
  "Hands-on lab",
  "Role-based coaching",
  "Follow-up working session",
];
