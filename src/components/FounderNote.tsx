import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { founderNote } from "@/data/libream";

export function FounderNote() {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-[#0B1120] sm:text-3xl">
            A note from us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            {founderNote.message}
          </p>
          <div className="mt-8 flex flex-col gap-6 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-heading text-base font-bold text-[#0B1120]">
                {founderNote.name}
              </p>
              <p className="text-sm text-[#475569]">{founderNote.role}</p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1120] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
            >
              <span>Say hello</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
