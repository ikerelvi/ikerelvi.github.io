import { Link } from "@tanstack/react-router";
import { Mail, Youtube } from "lucide-react";
import { EqualizerBars } from "./EqualizerBars";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link to="/" className="flex items-center gap-2.5">
              <EqualizerBars />
              <span className="font-display text-lg font-semibold">Iker Elvi</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Audio engineer & sound designer. Studio-driven sound for music and moving image.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
              Explore
            </span>
            <Link to="/music" className="text-sm text-foreground/90 hover:text-primary">Music</Link>
            <Link to="/post-production" className="text-sm text-foreground/90 hover:text-primary">Post-Production</Link>
            <Link to="/about" className="text-sm text-foreground/90 hover:text-primary">About</Link>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono-brand text-xs uppercase tracking-widest text-muted-foreground">
              Connect
            </span>
            <a
              href="mailto:ikersa92@gmail.com"
              className="flex items-center gap-2 text-sm text-foreground/90 hover:text-primary"
            >
              <Mail className="h-4 w-4" /> ikersa92@gmail.com
            </a>
            <a
              href="https://www.youtube.com/channel/UCdO-1raB30DM_eN7MB4Hadg"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-foreground/90 hover:text-primary"
            >
              <Youtube className="h-4 w-4" /> YouTube
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6">
          <p className="font-mono-brand text-xs text-muted-foreground">
            © {new Date().getFullYear()} Iker Elvi — Barcelona
          </p>
        </div>
      </div>
    </footer>
  );
}