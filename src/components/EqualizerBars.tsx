interface EqualizerBarsProps {
  className?: string;
  bars?: number;
}

/** Small animated equalizer used as a brand motif. */
export function EqualizerBars({ className = "", bars = 5 }: EqualizerBarsProps) {
  return (
    <span
      className={`inline-flex items-end gap-[2px] h-4 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="animate-eq block w-[3px] rounded-full bg-primary"
          style={{
            height: "100%",
            animationDelay: `${i * 0.15}s`,
            animationDuration: `${0.9 + (i % 3) * 0.25}s`,
          }}
        />
      ))}
    </span>
  );
}