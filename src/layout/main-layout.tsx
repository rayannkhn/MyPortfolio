import { ReactNode } from "react";

import { Inter } from "next/font/google";
import dynamic from "next/dynamic";

import Navbar from "@/layout/navbar";
import Footer from "@/layout/footer";
import { routes } from "@/data/navigationRoutes";
import { classNames } from "@/utility/classNames";

const FloatingParticles = dynamic(
  () => import("@/components/floating-particles"),
  { ssr: false }
);

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout(props: MainLayoutProps) {
  return (
    <>
      <div className={classNames("relative min-h-screen", inter.className)}>
        {/* ── Drifting dot-grid layer ─────────────────────── */}
        <div
          className="pointer-events-none fixed inset-0 -z-30 bg-dot-grid animate-drift-grid opacity-60 dark:opacity-40"
          aria-hidden
        />

        {/* ── Rising ambient particles ─────────────────────── */}
        <FloatingParticles />

        {/* ── Soft glow blobs ─────────────────────────────── */}
        <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
          {/* left blob – accent teal */}
          <div className="absolute -left-[8%] top-[5%] h-[28vw] w-[28vw] min-h-[260px] min-w-[260px] rounded-full bg-accent/20 blur-[100px] animate-blob-1" />
          {/* right blob – indigo/purple */}
          <div className="absolute -right-[6%] top-[28%] h-[32vw] w-[32vw] min-h-[280px] min-w-[280px] rounded-full bg-indigo-500/15 dark:bg-purple-500/15 blur-[110px] animate-blob-2" />
          {/* centre-bottom blob – emerald */}
          <div className="absolute left-[28%] bottom-[8%] h-[22vw] w-[22vw] min-h-[200px] min-w-[200px] rounded-full bg-emerald-400/12 dark:bg-emerald-500/8 blur-[90px] animate-blob-3" />
        </div>

        <Navbar routes={routes} />
        <main className="relative z-10">{props.children}</main>
      </div>
      <Footer />
    </>
  );
}
