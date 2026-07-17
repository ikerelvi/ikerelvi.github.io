import { Mail, Youtube, MapPin } from "lucide-react";
import { EqualizerBars } from "@/components/EqualizerBars";
import { usePageMeta } from "@/lib/use-page-meta";

export default function Contact() {
  usePageMeta({
    title: "Contact — Iker Elvi",
    description:
      "Get in touch with Iker Elvi for music production, post-production and game audio projects. Based in Barcelona.",
  });
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
      <EqualizerBars bars={7} className="mx-auto h-6" />
      <h1 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Let's talk sound
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
        If you'd like to collaborate, discuss opportunities, or just connect, reach out — I'd love
        to hear about your project.
      </p>

      <div className="mt-10 flex flex-col items-center gap-4">
        <a
          href="mailto:ikersa92@gmail.com"
          className="inline-flex items-center gap-2 rounded-md bg-gradient-amber px-6 py-3 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
        >
          <Mail className="h-4 w-4" /> ikersa92@gmail.com
        </a>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" /> Utrecht, Netherlands
          </span>
          <a
            href="https://www.youtube.com/channel/UCdO-1raB30DM_eN7MB4Hadg"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <Youtube className="h-4 w-4 text-primary" /> YouTube
          </a>
        </div>
      </div>
    </section>
  );
}