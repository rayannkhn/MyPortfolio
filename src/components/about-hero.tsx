import Image from "next/image";
import Link from "next/link";

import { AnimatePresence } from "framer-motion";

import FadeUp from "@/animation/fade-up";
import FadeRight from "@/animation/fade-right";
import heroProfileImg from "@/public/images/rayan.png";

export default function AboutHero() {
  return (
    <div className="mx-auto mt-0 flex max-w-7xl flex-col items-center gap-6 px-6 pt-20 text-center sm:px-14 md:mt-20 md:px-20 lg:mt-0 lg:flex-row lg:text-left">
      <div className="w-full sm:w-1/2 md:w-2/3 lg:inline-block lg:h-full lg:w-1/2">
        <AnimatePresence>
          <FadeUp key="hero-image" duration={0.6}>
            <div className="relative mx-auto flex items-center justify-center px-0 xl:px-16">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent via-cyan-400 to-teal-600 opacity-30 blur-2xl xl:inset-16" />
              {/* Inner ring border */}
              <div className="relative rounded-2xl bg-gradient-to-br from-accent via-cyan-400 to-teal-700 p-[3px]">
                <Image
                  src={heroProfileImg}
                  width={500}
                  height={500}
                  className="h-auto w-full rounded-2xl object-cover"
                  alt="Muhammad Rayan"
                  priority
                />
              </div>
            </div>
          </FadeUp>
        </AnimatePresence>
      </div>
      <div className="sm:1/2 mt-10 w-full lg:w-1/2">
        <AnimatePresence>
          <FadeUp key="title-greeting" duration={0.6}>
            <h1 className="animate-shimmer bg-gradient-to-r from-accent via-cyan-400 to-accent bg-[length:200%_auto] bg-clip-text py-1 text-3xl font-bold text-transparent dark:from-accent dark:via-cyan-300 dark:to-accent sm:text-4xl md:text-5xl">
              Hi, I&apos;m Muhammad Rayan
            </h1>
          </FadeUp>
          <FadeUp key="description-1" duration={0.6} delay={0.2}>
            <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              I turn vision into reality with code. Whether I&apos;m working on
              a website or any digital product, I bring my commitment to design
              excellence and user-centered thinking to every project I work on.
            </p>
          </FadeUp>
          <FadeUp key="description-2" duration={0.6} delay={0.4}>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Explore my latest{" "}
              <Link href="/projects" className="underline underline-offset-4">
                <span className="text-accent">projects</span>
              </Link>{" "}
              showcasing my expertise in Flutter, Python, Full Stack
              Development, and UI/UX Design.
            </p>
          </FadeUp>
          <FadeRight
            key="hero-location"
            duration={0.6}
            delay={0.8}
            className="mr-0 mt-8 flex items-center justify-center gap-4 lg:mr-8 lg:justify-end"
          >
            <div className="relative flex w-12 gap-4 overflow-hidden rounded-md">
              <Image
                className="-z-10 h-full w-full bg-cover bg-no-repeat"
                alt="Pakistan flag"
                src="https://flagcdn.com/pk.svg"
                width={15}
                height={15}
              />
            </div>
            <span className="text-lg font-medium text-foreground">
              Peshawar, Pakistan
            </span>
          </FadeRight>
        </AnimatePresence>
      </div>
    </div>
  );
}
