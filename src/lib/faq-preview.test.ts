import { describe, expect, it } from "vitest";
import { selectFaqPreview } from "./faq-preview";

describe("selectFaqPreview", () => {
  it("keeps only the first five questions for the homepage", () => {
    const faqs = Array.from({ length: 8 }, (_, index) => ({ id: `faq-${index + 1}` }));

    expect(selectFaqPreview(faqs)).toEqual(faqs.slice(0, 5));
  });
});
