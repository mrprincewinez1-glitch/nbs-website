import { site } from "./site";

export type EnquiryFields = {
  name: string;
  organisation: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

/** Normalised WhatsApp number, or an empty string when not configured. */
export const whatsappNumber = (): string => site.contact.whatsapp.replace(/\D+/g, "");

export const emailAddress = (): string => site.contact.email.trim();

/**
 * Plain-text message body shared by the WhatsApp, email and copy fallbacks.
 * No fields are silently dropped and nothing is transmitted by the website.
 */
export const formatEnquiryMessage = (fields: EnquiryFields): string => {
  const reply = fields.email && fields.phone
    ? `${fields.email} / ${fields.phone}`
    : fields.email || fields.phone;

  const lines = [
    `${site.name} — Enquiry`,
    "",
    `Name: ${fields.name}`,
    `Organisation: ${fields.organisation || "Not provided"}`,
    `Reply via: ${reply}`,
    `Topic: ${fields.topic}`,
    "",
    fields.message,
  ];
  return lines.join("\n");
};

/** Opens the visitor's mail app with the message ready to review and send. */
export const buildEmailHref = (fields: EnquiryFields): string => {
  const to = emailAddress();
  if (!to) return "";
  const subject = `Website enquiry — ${fields.topic}`;
  const body = formatEnquiryMessage(fields);
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/** Opens WhatsApp with the message ready to review and send. */
export const buildWhatsAppHref = (fields: EnquiryFields): string => {
  const number = whatsappNumber();
  if (!number) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(formatEnquiryMessage(fields))}`;
};

export const enquiryTopics = [
  "Free 30-minute discovery call",
  "General enquiry",
  "Business Advisory",
  "Sales & Growth Systems",
  "AI & Digital Engineering",
  "Learning & Development",
  "Training enquiry",
  "Other",
];
