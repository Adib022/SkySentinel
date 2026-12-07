// Every markdown file in src/content/journal becomes a journal entry (README.md is ignored).
const journalFiles = import.meta.glob("../content/journal/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const JOURNAL_CATEGORIES = [`Essay`, `Travel`, `Technical`, `Notes`];

export function parseJournalFile(e, t) {
  let n = e.split(`/`).pop().replace(/\.md$/, ``);
  if (n.toLowerCase() === `readme`) return null;
  let r = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/),
    i = {},
    a = t;
  if (r) {
    a = r[2];
    for (let e of r[1].split(/\r?\n/)) {
      let t = e.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
      t && (i[t[1]] = t[2].replace(/^["']|["']$/g, ``));
    }
  }
  let o = a.trim().split(/\s+/).length,
    s = JOURNAL_CATEGORIES.includes(i.category) ? i.category : `Notes`;
  return {
    slug: n,
    title: i.title || n,
    date: i.date || ``,
    category: s,
    excerpt: i.excerpt || ``,
    cover: i.cover || void 0,
    coverAlt: i.coverAlt || void 0,
    featured: i.featured === `true`,
    sample: i.sample === `true`,
    body: a.trim(),
    readingMinutes: Math.max(1, Math.round(o / 220)),
  };
}

export const articles = Object.entries(journalFiles)
  .map(([e, t]) => parseJournalFile(e, t))
  .filter((e) => e !== null)
  .sort((e, t) => t.date.localeCompare(e.date));

export const getArticle = (e) => articles.find((t) => t.slug === e);

export const featuredArticle = articles.find((e) => e.featured) ?? articles[0];

export function formatDate(e, t = `long`) {
  if (!e) return ``;
  let n = new Date(e + `T00:00:00`);
  return Number.isNaN(n.getTime())
    ? e
    : n.toLocaleDateString(
        `en-GB`,
        t === `long`
          ? {
              day: `numeric`,
              month: `long`,
              year: `numeric`,
            }
          : {
              day: `2-digit`,
              month: `short`,
              year: `numeric`,
            },
      );
}
