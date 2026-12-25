/**
 * Central site configuration.
 *
 * Business identity, contact channels, navigation and footer content live here
 * so components remain presentation-only. Empty contact fields are hidden
 * automatically until real destinations are supplied.
 */

import { divisions } from "../data/divisions";

export type NavChild = {
  label: string;
  href: string;
  description: string;
  number: string;
  accent: "teal" | "blue" | "coral" | "slate";
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export type SocialLink = {
  label: string;
  href: string;
};

export type BrandColours = {
  navy: string;
  teal: string;
  blue: string;
  coral: string;
  white: string;
  neutral: string;
  muted: string;
};

export type SiteConfig = {
  name: string;
  abbreviation: string;
  tagline: string;
  motto: string;
  description: string;
  mission: string;
  vision: string;
  websiteUrl: string;
  demoMode: boolean;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  brand: {
    colours: BrandColours;
    headingFont: string;
    bodyFont: string;
  };
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
    location: string;
    coverage: string;
    availability: string;
    preferredContactMethods: string[];
  };
  socials: SocialLink[];
  navigation: NavItem[];
  primaryCta: {
    label: string;
    href: string;
  };
  footer: {
    description: string;
    columns: FooterColumn[];
    legalLinks: FooterLink[];
  };
  seo: {
    defaultTitle: string;
    titleSeparator: string;
    ogImage: string;
    twitterHandle: string;
  };
};

export const site: SiteConfig = {
  name: "NewWorld Business Solutions",
  abbreviation: "NBS",
  tagline: "Intelligence, Engineered for Growth.",
  motto: "Your Growth. Our Business.",
  description:
    "NewWorld Business Solutions is an AI-led business solutions company helping organisations improve performance through business strategy, sales development, intelligent automation and digital technology.",
  mission:
    "We combine strategic thinking, artificial intelligence and business innovation to help organisations acquire customers, optimise operations and unlock sustainable growth.",
  vision:
    "A future where every ambitious African business operates with the intelligence of a global enterprise.",
  // Placeholder domain: set SITE_URL in your hosting environment before launch.
  websiteUrl: "https://newworldbusinesssolutions.com",
  // Demo mode keeps illustrative content clearly labelled and suppresses
  // unverified social proof. It does not hide the enquiry journey.
  demoMode: true,
  logo: {
    src: "nbs-logo.png",
    alt: "NewWorld Business Solutions — Intelligence, Engineered for Growth.",
    width: 1800,
    height: 894,
  },
  brand: {
    colours: {
      navy: "#17262F",
      teal: "#52B8AB",
      blue: "#2757B0",
      coral: "#D06B64",
      white: "#FFFFFF",
      neutral: "#F5F8F8",
      muted: "#5C6D76",
    },
    headingFont: "Manrope",
    bodyFont: "Inter",
  },
  contact: {
    // Add real destinations when available. Leave blank rather than inventing
    // an address, number or inbox.
    email: "aisolutionsnewworld@gmail.com",
    phone: "+233 24 149 0023",
    whatsapp: "233241490023", // International format, digits only, e.g. "233XXXXXXXXX"
    address: "",
    location: "Ghana",
    coverage: "Ghana · Africa · International",
    availability: "Monday–Friday, 09:00–17:00 GMT",
    preferredContactMethods: ["WhatsApp", "Email", "Phone call"],
  },
  socials: [
    // Example: { label: "LinkedIn", href: "https://www.linkedin.com/company/..." }
  ],
  navigation: [
    { label: "About", href: "/about" },
    {
      label: "Solutions",
      href: "/solutions",
      children: divisions.map((division) => ({
        label: division.name,
        href: division.slug,
        description: division.tagline,
        number: division.number,
        accent: division.accent,
      })),
    },
    { label: "Industries", href: "/industries" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  primaryCta: {
    label: "Book a free consultation",
    href: "/contact",
  },
  footer: {
    description:
      "An AI-led business solutions company bringing strategy, sales execution and intelligent technology together to solve practical business problems.",
    columns: [
      {
        title: "Solutions",
        links: [
          { label: "Business Advisory", href: "/solutions/business-advisory" },
          { label: "Sales & Growth Systems", href: "/solutions/sales-growth" },
          { label: "AI & Digital Engineering", href: "/solutions/ai-digital" },
          { label: "Learning & Development", href: "/solutions/learning" },
          { label: "All solutions", href: "/solutions" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About NBS", href: "/about" },
          { label: "How we work", href: "/approach" },
          { label: "Industries", href: "/industries" },
          { label: "Insights", href: "/insights" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
    legalLinks: [{ label: "Privacy", href: "/privacy" }],
  },
  seo: {
    defaultTitle:
      "NewWorld Business Solutions | Intelligence, Engineered for Growth.",
    titleSeparator: " | ",
    ogImage: "/og-default.png",
    twitterHandle: "",
  },
};

export const hasContactChannel = (): boolean =>
  Boolean(site.contact.email || site.contact.phone || site.contact.whatsapp);
