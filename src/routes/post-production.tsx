import { createFileRoute } from "@tanstack/react-router";
import { Youtube } from "lucide-react";

export const Route = createFileRoute("/post-production")({
  head: () => ({
    meta: [
      { title: "Post-Production — Iker Elvi" },
      {
        name: "description",
        content:
          "Sound design, editing and mixing for film and visual media, including a full 5.1 mix of a Jurassic Park scene.",
      },
      { property: "og:title", content: "Post-Production — Iker Elvi" },
      {
        property: "og:description",
        content:
          "Sound design, editing and mixing for film and visual media by Iker Elvi.",
      },
      { property: "og:url", content: "/post-production" },
    ],
    links: [{ rel: "canonical", href: "/post-production" }],
  }),
  component: PostProductionPage,
});

const tags = ["Sound Redesign", "5.1", "Cinematic"];
const work = [
  "Dialogue edit + ADR integration",
  "Foley (props + footsteps) and editorial",
  "Creature design layers + impact/transients",
  "5.1 routing, panning and printmaster",
];

function PostProductionPage() {
  return (
    <div>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
            Portfolio — Post-Production
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Sound for Picture
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Sound design, editing and mixing for film and visual media — from
            dialogue and foley to full surround mixes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <article className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono-brand text-xs text-primary"
              >
                {t}
              </span>
            ))}
            <span className="ml-auto font-mono-brand text-xs text-muted-foreground">
              Post · 2025
            </span>
          </div>

          <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Jurassic Park — T. rex Scene
          </h2>
          <p className="mt-1 font-mono-brand text-sm text-primary">
            Sound Post & 5.1 Mix
          </p>

          <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-border">
            <iframe
              title="Jurassic Park T. rex scene — sound post by Iker Elvi"
              src="https://www.youtube.com/embed/eqCCqMUsJ24"
              width="100%"
              height="100%"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold">Overview</h3>
              <p className="mt-2 text-muted-foreground">
                Full sound post-production for a T. rex scene: ADR, foley,
                ambiences, SFX, music integration and a final 5.1 mix.
              </p>
              <p className="mt-4 font-mono-brand text-sm text-foreground/80">
                Role: ADR, Foley, Sound Design, Ambiences, Music Edit, 5.1 Mix
              </p>
              <p className="mt-1 font-mono-brand text-sm text-foreground/80">
                Tools: Pro Tools
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold">What I did</h3>
              <ul className="mt-2 space-y-2">
                {work.map((w) => (
                  <li key={w} className="flex gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="https://youtu.be/eqCCqMUsJ24"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <Youtube className="h-4 w-4" /> Watch on YouTube
          </a>

          <p className="mt-6 font-mono-brand text-xs text-muted-foreground">
            Short excerpts only for portfolio. Original picture belongs to its
            respective owners.
          </p>
        </article>
      </section>
    </div>
  );
}