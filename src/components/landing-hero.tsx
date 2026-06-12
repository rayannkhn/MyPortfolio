import { useEffect, useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

import FadeUp from "@/animation/fade-up";
import { ArrowTopRight } from "@/components/icons";
import heroProfileImg from "@/public/images/rayan.png";

const stats = [
  { label: "Projects Shipped", value: "5+" },
  { label: "Languages & Frameworks", value: "15+" },
  { label: "GitHub Repos", value: "10+" },
];

export default function LandingHero() {
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  let progress = 0;
  const { current: elContainer } = ref;
  if (elContainer) {
    progress = Math.min(1, scrollY / elContainer.clientHeight);
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      animate={{ transform: `translateY(${progress * 15}vh)` }}
      transition={{ type: "spring", stiffness: 100 }}
      ref={ref}
      className="flex min-h-[calc(100vh-72px)] items-center px-6 sm:px-14 md:px-20"
    >
      <div className="w-full">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col-reverse items-center gap-10 lg:flex-row lg:gap-16">
            {/* ── Left: Text Content ─────────────────────── */}
            <div className="w-full lg:w-1/2">
              <AnimatePresence>
                {/* Tag line */}
                <FadeUp key="tag" duration={0.5}>
                  <span className="mb-4 inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
                    Available for work
                  </span>
                </FadeUp>

                {/* Name */}
                <FadeUp key="title-main" duration={0.6} delay={0.05}>
                  <h1 className="animate-shimmer bg-gradient-to-r from-accent via-cyan-400 to-accent bg-[length:200%_auto] bg-clip-text py-1 text-4xl font-bold leading-tight text-transparent dark:from-accent dark:via-cyan-300 dark:to-accent sm:text-5xl md:text-6xl">
                    Muhammad Rayan
                  </h1>
                  <p className="mt-1 text-base font-medium tracking-wide text-zinc-500 dark:text-zinc-400 sm:text-lg">
                    Flutter Developer · Full Stack Engineer · UI/UX Designer
                  </p>
                </FadeUp>

                {/* Bio */}
                <FadeUp key="description" duration={0.6} delay={0.15}>
                  <p className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                    CS student at{" "}
                    <span className="font-semibold text-accent">
                      FAST NUCES
                    </span>{" "}
                    building real products for Pakistani markets. Experienced in{" "}
                    <span className="font-semibold text-accent">Flutter</span>,{" "}
                    <span className="font-semibold text-accent">Python</span>,{" "}
                    and full-stack web with 5 shipped projects spanning mobile
                    apps, AI/ML pipelines, and early-stage startups.
                  </p>
                </FadeUp>

                {/* CTA buttons */}
                <FadeUp key="buttons" duration={0.6} delay={0.25}>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/projects"
                      className="group flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-xl hover:shadow-accent/30"
                    >
                      View My Work
                      <ArrowTopRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                    <button
                      onClick={() => {
                        const btn =
                          document.getElementById("global-contact-btn");
                        if (btn) btn.click();
                      }}
                      className="rounded-full border border-zinc-300 bg-background/50 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground hover:text-background dark:border-zinc-700"
                    >
                      Get in Touch
                    </button>
                  </div>
                </FadeUp>

                {/* Stats row */}
                <FadeUp key="stats" duration={0.6} delay={0.35}>
                  <div className="mt-10 flex flex-wrap gap-8 border-t border-zinc-200/10 pt-8">
                    {stats.map((s) => (
                      <div key={s.label}>
                        <p className="text-2xl font-bold text-accent">
                          {s.value}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeUp>
              </AnimatePresence>
            </div>

            {/* ── Right: Profile Photo ───────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex w-full items-center justify-center lg:w-1/2"
            >
              <div className="relative">
                {/* Outer ambient glow */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent via-cyan-400 to-teal-700 opacity-20 blur-3xl" />
                {/* Gradient border ring */}
                <div className="relative rounded-3xl bg-gradient-to-br from-accent via-cyan-400 to-teal-700 p-[3px] shadow-2xl shadow-accent/20">
                  <Image
                    src={heroProfileImg}
                    width={420}
                    height={420}
                    className="rounded-3xl object-cover"
                    alt="Muhammad Rayan"
                    priority
                  />
                </div>
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-4 -left-4 rounded-xl border border-accent/30 bg-zinc-900/90 px-4 py-2 shadow-xl backdrop-blur-md"
                >
                  <p className="text-xs font-semibold text-accent">
                    🇵🇰 Peshawar, Pakistan
                  </p>
                </motion.div>
                {/* Floating badge 2 */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -right-4 -top-4 rounded-xl border border-accent/30 bg-zinc-900/90 px-4 py-2 shadow-xl backdrop-blur-md"
                >
                  <p className="text-xs font-semibold text-accent">
                    ⚡ Open to Freelance
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
