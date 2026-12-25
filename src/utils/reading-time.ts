/** Estimate reading time for mixed Chinese / English Markdown. */
export function readingTimeMinutes(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_~\-]/g, ' ');

  const chineseChars = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (text.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? [])
    .length;

  const minutes = chineseChars / 400 + latinWords / 200;
  return Math.max(1, Math.ceil(minutes));
}
