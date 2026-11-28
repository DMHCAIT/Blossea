export interface SearchEntry {
  title: string;
  keywords: string[];
  description?: string;
}

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function editDistance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
}

function wordMatchScore(query: string, words: string[], allowShortTypos: boolean) {
  if (words.some((word) => word.includes(query))) return 0;
  const limit = query.length >= 7 ? 2 : query.length >= 4 || (allowShortTypos && query.length >= 3) ? 1 : 0;
  if (!limit) return Infinity;

  return Math.min(
    Infinity,
    ...words
      .filter((word) => Math.abs(word.length - query.length) <= limit)
      .map((word) => {
        const distance = editDistance(query, word);
        return distance <= limit ? distance : Infinity;
      }),
  );
}

function matchScore(query: string, entry: SearchEntry) {
  const title = normalize(entry.title);
  const keywords = entry.keywords.map(normalize);
  const description = normalize(entry.description || '');

  if (title === query) return 0;
  if (title.startsWith(query)) return 1;
  if (title.includes(query)) return 2;
  if ([...keywords, description].some((field) => field.includes(query))) return 3;

  const terms = query.split(' ');
  const titleWords = title.split(' ');
  const words = [title, ...keywords].join(' ').split(' ');
  const titleScores = terms.map((term) => wordMatchScore(term, titleWords, terms.length > 1));
  if (titleScores.every(Number.isFinite)) {
    return 4 + titleScores.reduce((sum, score) => sum + score, 0) / terms.length;
  }
  const scores = terms.map((term) => wordMatchScore(term, words, terms.length > 1));
  return scores.every(Number.isFinite)
    ? 8 + scores.reduce((sum, score) => sum + score, 0) / terms.length
    : Infinity;
}

export function searchEntries<T extends SearchEntry>(query: string, entries: T[]): T[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  return entries
    .map((entry) => ({ entry, score: matchScore(normalizedQuery, entry) }))
    .filter(({ score }) => Number.isFinite(score))
    .sort((a, b) => a.score - b.score)
    .map(({ entry }) => entry);
}
