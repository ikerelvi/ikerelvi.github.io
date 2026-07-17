import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import aboutImg from "@/assets/iker_3.jpg";
import { usePageMeta } from "@/lib/use-page-meta";

const software = ["Pro Tools", "Ableton Live", "Wwise", "DiGiCo SD Series"];
const focus = ["Recording", "Mixing", "Mastering", "Sound Design", "Implementation"];

export default function About() {
  usePageMeta({
    title: "About — Iker Elvi",
    description:
      "Iker Elvi is an audio engineer and sound designer combining recording, mixing and sound design with a decade in software development.",
  });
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
            I'm an Audio Engineer and Sound Designer recently relocated to the <b>Netherlands</b>, where I'm looking to contribute to creative teams
            across music, post-production, and interactive media.
            Before graduating from <b>SAE Institute Barcelona</b>, I had already started my professional career in the audiovisual industry. During my 
            studies, I joined <b>Deluxe</b>, one of the world's leading media and entertainment service providers, gaining hands-on experience in 
            professional post-production workflows. Shortly afterwards, I was also invited to join the technical team at <b>SAE Institute Barcelona</b>, where 
            I supported students, maintained professional studio facilities, and helped ensure the smooth operation of practical sessions.
            Alongside my professional experience, I've collaborated on a range of music productions while developing expertise in dialogue editing, sound 
            design, audio restoration, mixing, and post-production. Working across both music and audiovisual projects has allowed me to build a versatile 
            skill set that combines technical precision with creative problem-solving.
            Having recently moved to the Netherlands, I'm excited to bring this international experience to new projects and continue growing within the 
            audio and post-production industry.
            I bring a technical + creative approach to
            every project, blending recording, mixing, mastering and sound design with a decade of
            experience in software development.

          </p>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">My journey</h2>
              <p className="mt-4 text-muted-foreground">
                As a guitarist and bassist, I've played in bands and recorded studio albums — from
                rehearsals to live shows. That experience shapes how I approach sound: balancing
                musicality with technical clarity.
              </p>
              <p className="mt-4 text-muted-foreground">
                Currently studying Audio Production at{" "}
                <span className="text-foreground">SAE Barcelona</span>, transitioning from a decade
                in software development — a combination that lets me tackle both the artistic and
                technical sides of audio with precision.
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