import { z } from "zod";

/** Details a visitor must give before the chat assistant unlocks. Limits match the enquiry database rules. */
export const chatLeadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  practice: z.string().trim().min(1, "Please enter your practice or PCN").max(150, "Practice name is too long"),
  email: z.string().trim().min(1, "Please enter your work email").email("Please enter a valid email address").max(255, "Email is too long"),
});
export type ChatLead = z.infer<typeof chatLeadSchema>;

/** A conversation may use the assistant only while it is tied to a saved enquiry. */
export function isChatUnlocked(
  convo: { contact_submission_id: string | null } | null,
  lead: { id: string } | null,
): boolean {
  return !!convo && !!convo.contact_submission_id && !!lead && lead.id === convo.contact_submission_id;
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? "";
}

/** Visitor-typed text placed in the assistant's instructions: single line, no markup, capped. */
export function promptSafe(value: string, max = 80): string {
  return value.replace(/[\r\n\t`<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}
