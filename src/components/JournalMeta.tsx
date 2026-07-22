interface JournalMetaItem {
  label: string;
  value: string;
}

interface JournalMetaProps {
  items: JournalMetaItem[];
}

export function JournalMeta({ items }: JournalMetaProps) {
  return (
    <div className="my-10 grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <p className="text-sm text-muted-foreground">
            {item.label}
          </p>

          <p className="mt-1 font-medium text-foreground">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}