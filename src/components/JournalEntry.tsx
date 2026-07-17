import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type JournalEntryProps = {
  slug: string;
  year: string;
  category: string;
  title: string;
  description: string;
};

export function JournalEntry({
  slug,
  year,
  category,
  title,
  description,
}: JournalEntryProps) {
  return (
    <article className="border-t border-border/60 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:justify-between">
        <div>
          <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
            {category}
          </span>

          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
            {title}
          </h2>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            {description}
          </p>

          <Link
            to={`/journal/${slug}`}
            className="mt-5 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-foreground"
          >
            Read article
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <span className="font-mono-brand text-xs text-muted-foreground">
          {year}
        </span>
      </div>
    </article>
  );
}