/*type JournalImageProps = {
  src: string;
  alt: string;
  caption?: string;
};

export function JournalImage({
  src,
  alt,
  caption,
}: JournalImageProps) {
  return (
    <figure className="my-10">
      <img
        src={src}
        alt={alt}
        className="w-full rounded-2xl border border-border shadow-elegant"
      />

      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}*/

type JournalImageProps = {
  src: string;
  alt: string;
  caption?: string;
  size?: "small" | "medium" | "large";
};

export function JournalImage({
  src,
  alt,
  caption,
  size = "large",
}: JournalImageProps) {
  const sizeClasses = {
    small: "max-w-md",
    medium: "max-w-2xl",
    large: "w-full",
  };

  return (
    <figure className={`my-10 ${sizeClasses[size]} mx-auto`}>
      <img
        src={src}
        alt={alt}
        className="w-full rounded-2xl border border-border shadow-elegant"
      />

      {caption && (
        <figcaption className="mt-3 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}