import type { DivisionId } from "./services";

export type EngagementPhase = {
  number: string;
  title: string;
  activity: string;
  output: string;
};

export type DivisionConnection = {
  division: DivisionId;
  handoff: string;
};

export type DivisionDetail = {
  id: DivisionId;
  lead: string;
  intro: [string, string];
  flow: [string, string, string, string];
  railInput: string;
  railOutput: string;
  railCaption: string;
  phases: EngagementPhase[];
  outputs: string[];
  connections: DivisionConnection[];
  relatedInsightSlug: string;
  ctaNote: string;
};

/**
 * Editorial detail for each division. Service names and descriptions stay in
 * services.ts; this file holds the position, engagement sequence and hand-offs
 * that make each division page specific.
 */
export const divisionDetails: Record<DivisionId, DivisionDetail> = {
  "business-advisory": {
    id: "business-advisory",
    lead: "Good decisions start with an honest view of how the business works.",
    intro: [
      "Most performance constraints are not solved by buying another tool. They come from unclear priorities, weak hand-offs, or technology chosen before the business case is understood.",
      "We work with leadership to establish what is actually happening, where effort is being wasted and which changes deserve attention first. The result is a practical sequence that can be executed, not a report that sits on a shelf.",
    ],
    flow: ["Assess", "Diagnose", "Prioritise", "Sequence"],
    railInput: "Current operations and objectives",
    railOutput: "An agreed, sequenced improvement plan",
    railCaption: "Each assessment is scoped to the decisions leadership needs to make.",
    phases: [
      {
        number: "01",
        title: "Understand the current state",
        activity:
          "Structured interviews, document review and process walk-throughs across the areas affecting growth, delivery and customer experience.",
        output: "A shared picture of how work flows, where it stalls and what is constraining performance.",
      },
      {
        number: "02",
        title: "Identify what matters most",
        activity:
          "Separate urgent operational fixes from structural changes by looking at impact, effort, cost and dependency.",
        output: "An agreed set of priorities with clear ownership and a rationale for what is deferred.",
      },
      {
        number: "03",
        title: "Plan the sequence",
        activity:
          "Define the operating changes, technology decisions and phases that the organisation can realistically absorb.",
        output: "A phased improvement plan with checkpoints for reviewing progress and adjusting course.",
      },
    ],
    outputs: [
      "Business assessment findings and constraints",
      "Prioritised improvement opportunities",
      "Process and operating-model recommendations",
      "Phased digital transformation roadmap",
      "Decision criteria for technology investment",
    ],
    connections: [
      {
        division: "sales-growth",
        handoff: "Turns agreed target segments and growth priorities into a structured acquisition system.",
      },
      {
        division: "ai-digital",
        handoff: "Translates approved priorities into automation and applications where they remove real friction.",
      },
      {
        division: "learning",
        handoff: "Prepares managers and teams to run the new routines once they are introduced.",
      },
    ],
    relatedInsightSlug: "practical-ai-adoption-for-ghanaian-smes",
    ctaNote: "Engagements are scoped around your objectives. No fixed package or public price list.",
  },

  "sales-growth": {
    id: "sales-growth",
    lead: "Customer acquisition should not depend on memory, luck or one person's network.",
    intro: [
      "Informal selling can carry a business a long way. Growth exposes the gaps: inconsistent follow-up, poorly qualified enquiries, and a pipeline nobody can see clearly.",
      "We design and run structured sales operations around how your customers actually buy. That means clear stages, defined follow-up, reliable information and a method the team can repeat.",
    ],
    flow: ["Research", "Qualify", "Engage", "Manage"],
    railInput: "Market, offer and current pipeline",
    railOutput: "A repeatable sales operating routine",
    railCaption: "Stages and routines are configured around how your customers buy.",
    phases: [
      {
        number: "01",
        title: "Define the target and the offer",
        activity:
          "Review your market, current customers and sales materials to clarify who to approach and what to say.",
        output: "A focused target profile and a consistent positioning for outreach.",
      },
      {
        number: "02",
        title: "Build the acquisition routine",
        activity:
          "Set up prospect research, outreach channels, qualification criteria and a repeatable follow-up cadence.",
        output: "A working sales process with clear stages and ownership.",
      },
      {
        number: "03",
        title: "Run, measure and refine",
        activity:
          "Execute agreed campaigns and pipeline reviews, using real activity and conversion information to adjust the approach.",
        output: "A visible pipeline and a regular operating rhythm for the sales team.",
      },
    ],
    outputs: [
      "Target account and prospect research",
      "Lead generation and qualification criteria",
      "Sales campaign plans and execution routines",
      "Defined pipeline stages and follow-up discipline",
      "CRM-supported sales operations and reporting",
      "Customer retention and account-care routines",
    ],
    connections: [
      {
        division: "business-advisory",
        handoff: "Aligns growth targets and market focus with the wider business plan.",
      },
      {
        division: "ai-digital",
        handoff: "Automates repetitive research and follow-up while people own the relationships.",
      },
      {
        division: "learning",
        handoff: "Builds shared selling capability through role-relevant coaching.",
      },
    ],
    relatedInsightSlug: "why-growing-businesses-need-structured-sales-systems",
    ctaNote: "We discuss your objectives and current sales process before proposing an engagement shape.",
  },

  "ai-digital": {
    id: "ai-digital",
    lead: "Intelligent technology earns its place when it is built around real work.",
    intro: [
      "AI and automation are most useful on specific, bounded problems: a manual hand-off that delays response, documents that need checking, or information trapped across separate tools.",
      "We start with the workflow and the decision rights, then design the smallest reliable system that helps. Human oversight stays where judgement, relationships or risk require it.",
    ],
    flow: ["Map work", "Design", "Build", "Operate"],
    railInput: "A bounded, manual business workflow",
    railOutput: "A tested system with human oversight",
    railCaption: "We prototype narrowly before embedding a solution into daily work.",
    phases: [
      {
        number: "01",
        title: "Select the right workflow",
        activity:
          "Examine the tasks, data and hand-offs involved, and check whether automation is appropriate before committing to build.",
        output: "A defined use case with boundaries, inputs and approval points.",
      },
      {
        number: "02",
        title: "Prototype with real tasks",
        activity:
          "Build a narrow working version using approved data and realistic examples, with people reviewing output.",
        output: "A testable system and a clear view of where it helps or fails.",
      },
      {
        number: "03",
        title: "Embed and support",
        activity:
          "Connect the solution to the tools the team already uses, document how it works and hand over operating responsibility.",
        output: "An integrated system with maintenance, oversight and usage guidance.",
      },
    ],
    outputs: [
      "Task-focused AI agents and business assistants",
      "AI-assisted sales and workflow automation",
      "Document extraction and validation workflows",
      "Purpose-built business applications and websites",
      "CRM configuration and system integrations",
      "Digital platforms designed to grow with usage",
    ],
    connections: [
      {
        division: "business-advisory",
        handoff: "Confirms the business case and sequencing before technology is introduced.",
      },
      {
        division: "sales-growth",
        handoff: "Supports prospect research, follow-up discipline and reliable pipeline information.",
      },
      {
        division: "learning",
        handoff: "Helps teams use new tools carefully, verify output and apply guardrails.",
      },
    ],
    relatedInsightSlug: "how-ai-agents-can-support-business-operations",
    ctaNote: "Every build is scoped to a concrete workflow. We do not propose AI without a practical use case.",
  },

  learning: {
    id: "learning",
    lead: "Systems only hold when people know how to use them well.",
    intro: [
      "New processes and technology create uneven results when teams are handed tools without context, practice or clear expectations.",
      "Our training is built around the work your people actually do. Sessions combine explanation, realistic exercises and follow-up so capability transfers into daily habits.",
    ],
    flow: ["Scope", "Design", "Practise", "Apply"],
    railInput: "Roles, tasks and systems in use",
    railOutput: "Practical capability applied at work",
    railCaption: "Sessions are built around real tasks and reinforced after delivery.",
    phases: [
      {
        number: "01",
        title: "Scope the capability gap",
        activity:
          "Discuss roles, current routines and the systems or selling method being introduced.",
        output: "A focused training brief tied to real tasks, not generic modules.",
      },
      {
        number: "02",
        title: "Design the programme",
        activity:
          "Build role-relevant sessions, exercises and reference material around your market, tools and operating rules.",
        output: "An agreed programme with clear participation and practice activities.",
      },
      {
        number: "03",
        title: "Practise and follow through",
        activity:
          "Run workshops, hands-on labs or coaching, then revisit application with the team after the session.",
        output: "Confident adoption and a shared way of working that can be reinforced internally.",
      },
    ],
    outputs: [
      "Corporate sales training and coaching",
      "Prospecting, qualification and retention practice",
      "Sales operations and CRM usage training",
      "AI awareness and workplace productivity sessions",
      "Hands-on AI tools labs",
      "Responsible AI and data-privacy guidance",
    ],
    connections: [
      {
        division: "business-advisory",
        handoff: "Prepares teams for the operating changes agreed in the improvement plan.",
      },
      {
        division: "sales-growth",
        handoff: "Gives the sales team one shared method and common language.",
      },
      {
        division: "ai-digital",
        handoff: "Builds confidence, verification habits and responsible use around new systems.",
      },
    ],
    relatedInsightSlug: "practical-ai-adoption-for-ghanaian-smes",
    ctaNote: "No fixed public schedule. Programmes are scoped around your team and delivery format.",
  },
};

export type EntryPoint = {
  number: string;
  situation: string;
  detail: string;
  recommended: DivisionId;
  reason: string;
};

/** Honest starting points for visitors unsure which division to approach first. */
export const entryPoints: EntryPoint[] = [
  {
    number: "01",
    situation: "You need clarity before investing",
    detail: "Priorities are competing, processes rely on workarounds, or a technology decision needs a business case.",
    recommended: "business-advisory",
    reason: "Start with an assessment so the sequence is grounded in how the business actually works.",
  },
  {
    number: "02",
    situation: "You want repeatable customer acquisition",
    detail: "Enquiries are inconsistent, follow-up depends on individuals, or the pipeline is difficult to see.",
    recommended: "sales-growth",
    reason: "Build defined stages, qualification criteria and a routine the team can sustain.",
  },
  {
    number: "03",
    situation: "A manual workflow needs intelligent support",
    detail: "The same steps consume time, data sits in separate tools, or AI interest needs a bounded starting point.",
    recommended: "ai-digital",
    reason: "Target a specific workflow with clear oversight and a testable outcome.",
  },
  {
    number: "04",
    situation: "People need to run the change confidently",
    detail: "A new tool or sales method is being introduced and adoption is uneven across the team.",
    recommended: "learning",
    reason: "Use practical, role-relevant sessions built around everyday tasks.",
  },
];

export const getDivisionDetail = (id: DivisionId): DivisionDetail => divisionDetails[id];
