import { Link } from "react-router-dom";
import { ArrowRight, Disc3, Clapperboard, Gamepad2, Mic } from "lucide-react";
import heroImg from "@/assets/iker_1.jpg";
import studioImg from "@/assets/iker_2.jpg";
import { EqualizerBars } from "@/components/EqualizerBars";
import { usePageMeta } from "@/lib/use-page-meta";

const services = [
  {
    icon: Disc3,
    title: "Music Production",
    desc: "Recording, mixing and mastering with a technical and artistic approach.",
    to: "/music",
  },
  {
    icon: Clapperboard,
    title: "Post-Production",
    desc: "Sound design, editing and mixing for film and visual media.",
    to: "/post-production",
  },
  {
    icon: Gamepad2,
    title: "Game Audio",
    desc: "Interactive audio implementation using Wwise and middleware tools.",
    to: "/about",
  },
  {
    icon: Mic,
    title: "Live & Studio",
    desc: "Studio workflows, signal routing and professional audio systems.",
    to: "/about",
  },
] as const;

const tools = ["Pro Tools", "Ableton Live", "Wwise", "DiGiCo SD Series", "Midas"];

export default function Home() {
  usePageMeta({
    title: "Iker Elvi — Audio Engineer & Sound Designer",
    description:
      "Portfolio of Iker Elvi, audio engineer and sound designer working across music production, film post-production and game audio.",
  });
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5">
              <EqualizerBars bars={4} className="h-3" />
              <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
                Barcelona · Available for work
              </span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Audio Engineer & <span className="text-gradient-amber">Sound Designer</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              I work across <span className="text-foreground">music production</span>,{" "}
              <span className="text-foreground">film post-production</span> and{" "}
              <span className="text-foreground">game audio</span> — combining studio practice with a
              technical mindset to build sound that supports the experience with precision and
              intention.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/music"
                className="inline-flex items-center gap-2 rounded-md bg-gradient-amber px-5 py-3 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
              >
                Listen to my work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-amber opacity-20 blur-3xl" />
            <img
              src={heroImg}
              alt="Iker Elvi working at a mixing console in the studio"
              className="w-full rounded-2xl border border-border object-cover shadow-elegant"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            What I do
          </h2>
          <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
            01 — Services
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <s.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
          <img
            src={studioImg}
            alt="Iker Elvi in a studio environment"
            className="w-full rounded-2xl border border-border object-cover shadow-elegant"
            loading="lazy"
          />
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Precision. Clarity. Emotion.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Studio-driven sound for music and moving image. Whether recording and mixing a band,
              designing a film scene, or implementing interactive audio in Wwise — every decision
              serves the story.
            </p>
            <div className="mt-8">
              <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
                Tools & platforms
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {tools.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-background px-3 py-1.5 font-mono-brand text-xs text-foreground/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
        <EqualizerBars bars={7} className="mx-auto h-6" />
        <h2 className="mt-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Let's make something sound great.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Have a track, a scene, or a game that needs sound? I'd love to hear about it.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-amber px-6 py-3 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
        >
          Start a conversation <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}