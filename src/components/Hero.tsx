"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { mission } from "@/data/libream";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="border-b border-[#E2E8F0] bg-white pt-16 pb-20 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUp(0)} className="max-w-3xl">
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0B1120] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {mission.headline}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#475569] sm:text-xl">
            {mission.subline}
          </p>
        </motion.div>

        <motion.ul
          {...fadeUp(0.1)}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
        >
          {mission.promises.map((promise) => (
            <li
              key={promise}
              className="flex items-center gap-2.5 text-sm font-medium text-[#0B1120]"
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-700">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{promise}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div
          {...fadeUp(0.2)}
          className="mt-12 grid gap-5 sm:grid-cols-3"
        >
          {mission.paths.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#0B1120] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
            >
              <div>
                <h2 className="font-heading text-lg font-bold text-[#0B1120]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.text}
                </p>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120]">
                <span>Talk to us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
