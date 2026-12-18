"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { IntroVideo } from "./IntroVideo";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#0B1120] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        Skip to content
      </a>
      <IntroVideo />
      <div className="flex min-h-screen flex-col bg-white text-[#0B1120]">
        <ScrollProgressBar />
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
