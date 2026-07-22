import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { journalEntries } from "@/data/journal";
import { usePageMeta } from "@/lib/use-page-meta";
import { loadJournalArticle } from "@/lib/journal-loader";
import { JournalImage } from "@/components/JournalImage";
import { JournalHeader } from "@/components/JournalHeader";
import { JournalMeta } from "@/components/JournalMeta";
import { YouTubeEmbed } from "@/components/YoutubeEmbed";
import { SpotifyEmbed } from "@/components/SpotifyEmbed";

export default function JournalArticle() {
  const { slug } = useParams();

  const [Article, setArticle] = useState<React.ComponentType | null>(null);

  const metadata = journalEntries.find(
    (entry) => entry.slug === slug
  );

  usePageMeta({
    title: metadata
      ? `${metadata.title} — Iker Elvi`
      : "Journal — Iker Elvi",
    description: metadata?.description ?? "",
  });

  useEffect(() => {
    if (!slug) return;

    loadJournalArticle(slug).then((component) => {
      setArticle(() => component);
    });
  }, [slug]);

  if (!metadata) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="font-display text-4xl font-bold">
          Article not found
        </h1>
      </section>
    );
  }

  if (!Article) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-muted-foreground">
          Loading article...
        </p>
      </section>
    );
  }

  return (
      <article className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <JournalHeader
        category={metadata.category}
        title={metadata.title}
        description={metadata.description}
        year={metadata.year}
      />

      <div
          className="
            prose 
            prose-base
            dark:prose-invert
            prose-headings:font-display
            prose-headings:text-foreground
            prose-p:text-muted-foreground
            prose-strong:text-foreground
            prose-a:text-primary
            prose-a:no-underline
            hover:prose-a:underline
            prose-blockquote:border-primary
            prose-img:rounded-2xl
            prose-img:border
            prose-img:border-border
            mt-12
            max-w-none
          "
        >
        <Article
          components={{
            JournalImage,
            JournalMeta,
            YouTubeEmbed,
            SpotifyEmbed
          }}
        />
      </div>
    </article>
  );
}