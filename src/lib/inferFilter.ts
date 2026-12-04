// Keyword fallback for when the model answers a category question but forgets
// to call filter_projects. Returns the filter tags the question implies (a category
// name, plus any cross-category tag), or [] when it names none or asks for an
// overview of everything. Category names match a project's category; other tags
// match its tags.
const FILTER_PATTERNS: [string[], RegExp][] = [
  [["Applications"], /\bapps?\b|\bapplications?\b/],
  // AI-powered apps live in Applications, so also match the shared "AI" tag.
  [["AI & Machine Learning", "AI"], /\bai\b|machine learning|\bml\b|\bllms?\b|deep learning/],
  [["Systems"], /low[- ]level|\bc\+\+|\bcompilers?\b|\bembedded\b|systems programming|systems or/],
  [["Games"], /\bgames?\b|game dev|\bunity\b|\bunreal\b/],
];

const OVERVIEW = /\ball (of )?(your |the )?projects\b|\bevery project\b|\boverview\b|\bsummar/;

export function inferCategoryFilter(question: string): string[] {
  const q = question.toLowerCase();
  if (OVERVIEW.test(q)) return [];
  return FILTER_PATTERNS.filter(([, re]) => re.test(q)).flatMap(([tags]) => tags);
}
