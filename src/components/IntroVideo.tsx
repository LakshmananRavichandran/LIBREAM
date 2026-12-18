"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const INTRO_SEEN_KEY = "libream_intro_seen";

export function IntroVideo() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
        return;
      }
      const seen = sessionStorage.getItem(INTRO_SEEN_KEY);
      if (!seen) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]"
          role="dialog"
          aria-modal="true"
          aria-label="Libream intro video"
        >
          <video
            src="/videos/intro.mp4"
            autoPlay
            muted
            playsInline
            onEnded={dismiss}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-8 right-8 rounded-full border border-white/25 bg-black/50 px-5 py-2.5 text-xs font-medium tracking-wide text-white backdrop-blur-md transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
