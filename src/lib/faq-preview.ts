export const FAQ_PREVIEW_LIMIT = 5;

export function selectFaqPreview<T>(faqs: readonly T[]): T[] {
  return faqs.slice(0, FAQ_PREVIEW_LIMIT);
}
