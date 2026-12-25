export type Principle = {
  number: string;
  title: string;
  description: string;
};

/**
 * Operating principles derived from the supplied NBS positioning and method.
 * No company history, founding date, staff, clients or credentials are asserted.
 */
export const principles: Principle[] = [
  {
    number: "01",
    title: "Understand before recommending",
    description:
      "We look at how work actually happens, where it stalls and what people are working around before proposing a change.",
  },
  {
    number: "02",
    title: "Business need leads technology",
    description:
      "AI and automation are applied to bounded, real problems. They are not introduced because they are fashionable.",
  },
  {
    number: "03",
    title: "Build for the people who run it",
    description:
      "A system only holds when the team understands it, can verify its output and has a practical way to keep using it.",
  },
  {
    number: "04",
    title: "Stay honest about scope",
    description:
      "We say what belongs in an engagement and what does not. Illustrative examples are labelled as such and results are never promised in advance.",
  },
];

export const aboutFacts = [
  { label: "Focus", value: "Business strategy, sales systems, AI & digital engineering, learning" },
  { label: "Structure", value: "Four connected divisions, scoped around the problem" },
  { label: "Base", value: "Ghana" },
  { label: "Coverage", value: "Ghana · Africa · International" },
];
