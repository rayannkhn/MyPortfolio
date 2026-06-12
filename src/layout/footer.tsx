import ContactButton from "@/components/contact-form/contact-button";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";
import { siteMetadata } from "@/data/siteMetaData.mjs";

export default function Footer() {
  return (
    <footer className="relative w-full px-6 pb-10 pt-2 sm:px-14 md:px-20">
      {/* ── CTA card ─────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-accent/25 bg-background/60 shadow-xl backdrop-blur-md dark:bg-zinc-900/60">
        {/* subtle inner gradient header strip */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />

        <div className="flex flex-col items-center gap-5 px-8 py-10 text-center sm:py-12 md:gap-6">
          {/* badge */}
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-widest text-accent">
            Get in touch
          </span>

          {/* email – small, clean, clickable */}
          <a
            href={`mailto:${siteMetadata.email}`}
            target="_blank"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-accent sm:text-base"
          >
            <svg
              className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75"
              />
            </svg>
            {siteMetadata.email}
          </a>

          {/* headline */}
          <p className="max-w-md text-sm font-medium text-foreground/70 sm:text-base">
            Open for new opportunities — let&apos;s build something great
            together.
          </p>

          {/* CTA button */}
          <ContactButton />
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────── */}
      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-xs text-muted-foreground md:flex-row md:text-left">
        <span>
          © 2024 Muhammad Rayan · Built with Next.js &amp; Tailwind CSS
        </span>
        <div className="flex items-center gap-6">
          <a
            href={siteMetadata.github}
            target="_blank"
            className="h-5 w-5 transition-opacity hover:opacity-70"
            aria-label="GitHub"
          >
            <GithubIcon className="text-foreground" />
          </a>
          <a
            href={siteMetadata.twitter}
            target="_blank"
            className="h-5 w-5 transition-opacity hover:opacity-70"
            aria-label="Twitter"
          >
            <TwitterIcon className="text-foreground" />
          </a>
          <a
            href={siteMetadata.linkedin}
            target="_blank"
            className="h-5 w-5 transition-opacity hover:opacity-70"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="text-foreground" />
          </a>
        </div>
      </div>
    </footer>
  );
}
