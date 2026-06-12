import type { AppProps } from "next/app";
import { useRouter } from "next/router";

import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";

import MainLayout from "@/layout/main-layout";
import CursorTrailCanvas from "@/components/cursor-trail-canvas";
import ScrollProgressBar from "@/components/utility/scroll-progress-bar";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="dark">
        <MainLayout>
          {/* Top Scroll Progress Bar */}
          <ScrollProgressBar />
          {/* Global Canvas (Outside AnimatePresence so it doesn't remount) */}
          <CursorTrailCanvas className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
          
          <motion.div
            key={router.asPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
          >
            <Component {...pageProps} />
          </motion.div>
        </MainLayout>
      </ThemeProvider>
      <Analytics />
    </>
  );
}
