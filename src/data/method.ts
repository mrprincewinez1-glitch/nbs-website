export type MethodTone = "teal" | "blue" | "coral" | "slate";

export type MethodStep = {
  number: string;
  verb: string;
  title: string;
  description: string;
  output: string;
  tone: MethodTone;
};

/** The NBS method, shared by the homepage and the dedicated Approach page. */
export const methodSteps: MethodStep[] = [
  {
    number: "01",
    verb: "Understand",
    title: "See the business as it is.",
    description:
      "We explore your objectives, customers, existing systems, constraints and the challenges as your team experiences them.",
    output: "A shared, evidence-based view of the real problem",
    tone: "teal",
  },
  {
    number: "02",
    verb: "Design",
    title: "Choose the right response.",
    description:
      "We identify appropriate strategies, technology and implementation priorities. We are also honest about what is not needed.",
    output: "A prioritised, practical plan",
    tone: "blue",
  },
  {
    number: "03",
    verb: "Build",
    title: "Turn the plan into a working system.",
    description:
      "We develop or implement the agreed solution, test it against real workflows and integrate it with the tools your team uses.",
    output: "A working solution, owned and documented",
    tone: "coral",
  },
  {
    number: "04",
    verb: "Enable",
    title: "Make the change stick.",
    description:
      "We help your people use the system confidently, develop internal capability and improve it over time.",
    output: "Capable people and a path to improve",
    tone: "slate",
  },
];

export type ApproachGuardrail = {
  number: string;
  title: string;
  detail: string;
};

/** What the method deliberately does not do. */
export const approachGuardrails: ApproachGuardrail[] = [
  {
    number: "01",
    title: "No product before the problem",
    detail:
      "We do not open with a tool, platform or package to sell. The response is chosen after the operating reality is understood.",
  },
  {
    number: "02",
    title: "No AI without a bounded use case",
    detail:
      "Automation and AI are proposed only where a specific workflow benefits, with clear inputs, approval points and human oversight.",
  },
  {
    number: "03",
    title: "No fixed scope invented up front",
    detail:
      "Depth, duration and deliverables are agreed with you before work begins. We are explicit about what is deferred and why.",
  },
  {
    number: "04",
    title: "No handover without capability",
    detail:
      "Systems are documented and people are prepared to run them, so improvements do not depend on outside involvement indefinitely.",
  },
];

export type EngagementShape = {
  number: string;
  title: string;
  description: string;
  fits: string;
  divisions: string[];
};

/** Honest descriptions of how engagements can be structured — not packages or prices. */
export const engagementShapes: EngagementShape[] = [
  {
    number: "01",
    title: "Focused assessment",
    description:
      "A structured review of a specific constraint, such as operations, sales pipeline or technology readiness, with clear findings and a recommended sequence.",
    fits: "When you need clarity before committing to a larger change.",
    divisions: ["Business Advisory"],
  },
  {
    number: "02",
    title: "Division-led engagement",
    description:
      "Work scoped to a single discipline, such as building sales operations, implementing a bounded AI workflow, or training a team.",
    fits: "When the primary constraint sits clearly in one area.",
    divisions: ["One or more divisions as required"],
  },
  {
    number: "03",
    title: "Connected programme",
    description:
      "A phased response combining strategy, sales systems, technology and learning where the problem crosses functions.",
    fits: "When several constraints are reinforcing each other.",
    divisions: ["Business Advisory", "Sales & Growth Systems", "AI & Digital Engineering", "Learning & Development"],
  },
];
