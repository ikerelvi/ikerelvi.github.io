type SpotifyEmbedProps = {
  url: string;
  title?: string;
};

export function SpotifyEmbed({
  url,
  title = "Spotify player",
}: SpotifyEmbedProps) {
  return (
    <div className="my-10 overflow-hidden rounded-xl border border-border">
      <iframe
        src={url}
        width="100%"
        height="352"
        style={{ borderRadius: "12px" }}
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        title={title}
      />
    </div>
  );
}