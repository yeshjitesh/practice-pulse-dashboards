import { describe, expect, it } from "vitest";
import { chatLeadSchema, firstName, isChatUnlocked, promptSafe } from "./chat-gate";

describe("chat contact-details gate", () => {
  it("needs a name, a practice and a valid email before chat unlocks", () => {
    const ok = { name: "Sarah Jones", practice: "Oakwood Medical Centre", email: "sarah@oakwood.nhs.uk" };
    expect(chatLeadSchema.safeParse(ok).success).toBe(true);
    expect(chatLeadSchema.safeParse({ ...ok, name: "  " }).success).toBe(false);
    expect(chatLeadSchema.safeParse({ ...ok, practice: "" }).success).toBe(false);
    expect(chatLeadSchema.safeParse({ ...ok, email: "sarah@" }).success).toBe(false);
  });

  it("keeps the assistant locked unless the conversation is tied to a saved enquiry", () => {
    expect(isChatUnlocked(null, null)).toBe(false);
    expect(isChatUnlocked({ contact_submission_id: null }, null)).toBe(false);
    expect(isChatUnlocked({ contact_submission_id: "a" }, null)).toBe(false);
    expect(isChatUnlocked({ contact_submission_id: "a" }, { id: "b" })).toBe(false);
    expect(isChatUnlocked({ contact_submission_id: "a" }, { id: "a" })).toBe(true);
  });

  it("greets by first name and flattens visitor text used in instructions", () => {
    expect(firstName("  Sarah  Jones ")).toBe("Sarah");
    expect(promptSafe("Oak\nwood `<b>` {x}")).toBe("Oak wood b x");
    expect(promptSafe("a".repeat(200)).length).toBe(80);
  });
});
