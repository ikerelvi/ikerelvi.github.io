type JournalHeaderProps = {
  category: string;
  title: string;
  description: string;
  year: string;
};

export function JournalHeader({
  category,
  title,
  description,
  year,
}: JournalHeaderProps) {
  return (
    <header>
      <div className="flex items-center justify-between">
        <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
          {category}
        </span>

        <span className="font-mono-brand text-xs text-muted-foreground">
          {year}
        </span>
      </div>

      <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        {title}
      </h1>

      <p className="mt-6 text-lg text-muted-foreground">
        {description}
      </p>
    </header>
  );
}