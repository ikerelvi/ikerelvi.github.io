import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type Props = {
  article: {
    slug: string;
    title: string;
    category: string;
    date: string;
    description: string;
    image: string;
  };
};

export function JournalCard({ article }: Props) {
  return (
    <Link
      to={`/journal/${article.slug}`}
      className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/50"
    >
      <img
        src={article.image}
        alt={article.title}
        className="aspect-video w-full object-cover"
      />

      <div className="p-6">
        <div className="flex justify-between">
          <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
            {article.category}
          </span>

          <span className="font-mono-brand text-xs text-muted-foreground">
            {article.date}
          </span>
        </div>

        <h2 className="mt-4 font-display text-xl font-semibold">
          {article.title}
        </h2>

        <p className="mt-3 text-sm text-muted-foreground">
          {article.description}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Read more
          <ArrowRight className="h-4 w-4"/>
        </span>
      </div>
    </Link>
  );
}