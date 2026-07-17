import { useParams } from "react-router-dom";
import { journalEntries } from "@/data/journal";
import { usePageMeta } from "@/lib/use-page-meta";

export default function JournalArticle() {
  const { slug } = useParams();

  const article = journalEntries.find(
    (entry) => entry.slug === slug
  );

  usePageMeta({
    title: article
      ? `${article.title} — Iker Elvi`
      : "Journal — Iker Elvi",
    description: article?.description ?? "",
  });

  if (!article) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="font-display text-4xl font-bold">
          Article not found
        </h1>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
        {article.category}
      </span>

      <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {article.title}
      </h1>

      <p className="mt-6 text-lg text-muted-foreground">
        {article.description}
      </p>

    <div className="mt-12 border-t border-border pt-8">
    <div className="whitespace-pre-line text-muted-foreground leading-relaxed">
        {article.content}
    </div>
    </div>
    </article>
  );
}