import { usePageMeta } from "@/lib/use-page-meta";
import { JournalEntry } from "@/components/JournalEntry";
import { journalEntries } from "@/data/journal";

export default function Journal() {
  usePageMeta({
    title: "Journal — Iker Elvi",
    description:
      "Behind the scenes, experiments and thoughts about audio, technology and creativity.",
  });

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
          Journal
        </span>

        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Behind the process.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Experiments, breakdowns and stories from my journey through audio,
          technology and sound.
        </p>

        <div className="mt-16">
          {journalEntries
            .filter((entry) => entry.published)
            .map((entry) => (
              <JournalEntry key={entry.slug} {...entry} />
            ))}
        </div>
      </section>
    </div>
  );
}