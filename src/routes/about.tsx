import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import aboutImg from "@/assets/iker_3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Iker Elvi" },
      {
        name: "description",
        content:
          "Iker Elvi is an audio engineer and sound designer combining recording, mixing and sound design with a decade in software development.",
      },
      { property: "og:title", content: "About — Iker Elvi" },
      {
        property: "og:description",
        content:
          "Audio engineer and sound designer focused on music production, post-production and game audio.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const software = ["Pro Tools", "Ableton Live", "Wwise", "DiGiCo SD Series"];
const focus = ["Recording", "Mixing", "Mastering", "Sound Design", "Implementation"];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-20">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-amber opacity-15 blur-3xl" />
          <img
            src={aboutImg}
            alt="Iker Elvi in the studio"
            className="w-full rounded-2xl border border-border object-cover shadow-elegant"
          />
        </div>
        <div>
          <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
            About
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Hi, I'm Iker Elvi
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            I'm an audio engineer and sound designer working across music
            production, post-production for film and game audio. I bring a
            technical + creative approach to every project, blending recording,
            mixing, mastering and sound design with a decade of experience in
            software development.
          </p>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                My journey
              </h2>
              <p className="mt-4 text-muted-foreground">
                As a guitarist and bassist, I've played in bands and recorded
                studio albums — from rehearsals to live shows. That experience
                shapes how I approach sound: balancing musicality with technical
                clarity.
              </p>
              <p className="mt-4 text-muted-foreground">
                Currently studying Audio Production at{" "}
                <span className="text-foreground">SAE Barcelona</span>,
                transitioning from a decade in software development — a
                combination that lets me tackle both the artistic and technical
                sides of audio with precision.
              </p>
            </div>
            <div className="space-y-8">
              <div>
                <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
                  Software
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {software.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-background px-3 py-1.5 font-mono-brand text-xs"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="font-mono-brand text-xs uppercase tracking-widest text-primary">
                  Focus areas
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {focus.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-border bg-background px-3 py-1.5 font-mono-brand text-xs"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          Want to collaborate or just connect?
        </h2>
        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-gradient-amber px-6 py-3 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
        >
          Get in touch <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}