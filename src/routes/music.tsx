import { createFileRoute } from "@tanstack/react-router";
import { EqualizerBars } from "@/components/EqualizerBars";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Music — Iker Elvi" },
      {
        name: "description",
        content:
          "Selected music production, recording, mixing and mastering work by Iker Elvi.",
      },
      { property: "og:title", content: "Music — Iker Elvi" },
      {
        property: "og:description",
        content:
          "Selected music production, recording, mixing and mastering work by Iker Elvi.",
      },
      { property: "og:url", content: "/music" },
    ],
    links: [{ rel: "canonical", href: "/music" }],
  }),
  component: MusicPage,
});

type Release = {
  title: string;
  artist: string;
  year: string;
  genre: string;
  role: string;
  embed: string;
  height: number;
};

const releases: Release[] = [
  {
    title: "És el que hi ha",
    artist: "Von Paio",
    year: "2025",
    genre: "Catalan folk",
    role: "Production · Recording · Mixing · Mastering",
    embed: "https://open.spotify.com/embed/album/69yqjsxuZiEJuNIO04HMVr?utm_source=generator&theme=0",
    height: 352,
  },
  {
    title: "Hienes i fantasmes",
    artist: "Arnau Folch",
    year: "2025",
    genre: "Pop",
    role: "Production · Recording · Mixing · Bass & Guitar",
    embed: "https://open.spotify.com/embed/track/2jZIeiAV4tyMJZHrm5BctW?utm_source=generator&theme=0",
    height: 152,
  },
  {
    title: "Mama's Boy",
    artist: "Vlack Carmen",
    year: "2025",
    genre: "Rock",
    role: "Production · Recording · Mixing · Mastering",
    embed: "https://open.spotify.com/embed/track/5yPMdjsdPMRcO33z6HOM7u?utm_source=generator&theme=0",
    height: 152,
  },
  {
    title: "Descobert",
    artist: "Arnau Folch",
    year: "2024",
    genre: "Pop · Rumba",
    role: "Production · Composition · Bass & Guitar",
    embed: "https://open.spotify.com/embed/album/6pn125XdJ4bIOkOVYuziiT?utm_source=generator&theme=0",
    height: 152,
  },
  {
    title: "Something starts to Break",
    artist: "XNIGHT",
    year: "2017",
    genre: "Alternative Rock",
    role: "Production · Composition · Guitar",
    embed: "https://open.spotify.com/embed/album/6bZlMADOXuve4L9WPefvPt?utm_source=generator&theme=0",
    height: 152,
  },
  {
    title: "Gaslight Bay",
    artist: "XNIGHT",
    year: "2017",
    genre: "Alternative Rock",
    role: "Production · Composition · Guitar",
    embed: "https://open.spotify.com/embed/album/40jQ3nCSIN92YVXtTT5Yz6?utm_source=generator&theme=0",
    height: 152,
  },
  {
    title: "I am",
    artist: "XNIGHT",
    year: "2014",
    genre: "Alternative Rock",
    role: "Production · Composition · Guitar",
    embed: "https://open.spotify.com/embed/album/362BUqLCwYer0v5xuQJ2jP?utm_source=generator&theme=0",
    height: 152,
  },
];

function MusicPage() {
  return (
    <div>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
            Portfolio — Music
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Music Production
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Recording, mixing and mastering with a technical and artistic
            approach. A selection of recent releases.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10">
          {releases.map((r) => (
            <article
              key={r.title}
              className="grid gap-6 rounded-2xl border border-border bg-card p-6 md:grid-cols-2 md:items-center md:p-8"
            >
              <div>
                <div className="flex items-center gap-2">
                  <EqualizerBars bars={4} className="h-3" />
                  <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
                    {r.year} · {r.genre}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                  {r.title}
                </h2>
                <p className="mt-1 text-muted-foreground">{r.artist}</p>
                <p className="mt-4 font-mono-brand text-sm text-foreground/80">
                  {r.role}
                </p>
              </div>
              <div className="overflow-hidden rounded-xl">
                <iframe
                  title={`${r.title} by ${r.artist} on Spotify`}
                  src={r.embed}
                  width="100%"
                  height={r.height}
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="w-full"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card/50 p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold">More on Spotify</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A curated playlist of tracks produced by Iker Elvi.
          </p>
          <div className="mt-6 overflow-hidden rounded-xl">
            <iframe
              title="Music produced by Iker Elvi — Spotify playlist"
              src="https://open.spotify.com/embed/playlist/6taPQNwVheXlbKE4sWX2fa?utm_source=generator&theme=0"
              width="100%"
              height={352}
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full"
            />
          </div>
        </div>
      </section>
    </div>
  );
}