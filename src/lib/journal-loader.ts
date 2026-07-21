const articles = import.meta.glob("/src/content/journal/*.mdx");

export async function loadJournalArticle(slug: string) {
  const path = `/src/content/journal/${slug}.mdx`;

  const importer = articles[path];

  if (!importer) {
    return null;
  }

  const module = (await importer()) as {
    default: React.ComponentType;
  };

  return module.default;
}