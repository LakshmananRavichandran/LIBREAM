"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Clock,
  Laptop,
  LayoutDashboard,
  MapPin,
  Megaphone,
  MousePointerClick,
  Smartphone,
  Wrench,
  Zap,
} from "lucide-react";
import {
  serviceCategories,
  services,
  type Service,
} from "@/data/libream";
import { PageHero } from "@/components/MotionPrimitives";

const ICON_MAP: Record<Service["icon"], React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Laptop,
  LayoutDashboard,
  Bot,
  Smartphone,
  Zap,
  Wrench,
  Megaphone,
  MapPin,
  MousePointerClick,
  BarChart3,
};

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof serviceCategories)[number]>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "web-apps-mvps",
    "seo-local-search",
  ]);

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return services;
    return services.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  function toggleEstimatorService(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const estimatedWeeks = useMemo(() => {
    if (selectedIds.length === 0) return "1–2 weeks";
    if (selectedIds.length <= 2) return "2–4 weeks";
    if (selectedIds.length <= 4) return "4–8 weeks";
    return "8+ weeks";
  }, [selectedIds.length]);

  const contactHref =
    selectedIds.length > 0
      ? `/contact?service=${encodeURIComponent(selectedIds.join(","))}`
      : "/contact";

  return (
    <div>
      <PageHero
        eyebrow="What We Do"
        heading="Services"
        subheading="Whether you need something built or need more customers, you can start here."
      />

      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-heading text-2xl font-bold text-[#0B1120] sm:text-3xl">
              All 10 services
            </h2>
            <div
              className="inline-flex w-fit rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
              role="group"
              aria-label="Filter services by category"
            >
              {serviceCategories.map((category) => {
                const isPressed = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isPressed}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      isPressed
                        ? "bg-[#0B1120] text-white"
                        : "text-[#475569] hover:text-[#0B1120]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#0B1120] hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0B1120]">
                        <Icon className="h-5 w-5" aria-hidden={true} />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#475569]">
                          {service.number}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            service.category === "Software"
                              ? "bg-cyan-50 text-cyan-800"
                              : "bg-blue-50 text-blue-800"
                          }`}
                        >
                          {service.category}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1120]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.id)}`}
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1120] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md"
                    >
                      <span>Talk to us about this</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Sprint & Scope Estimator */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-bold text-[#0B1120] sm:text-3xl">
                  Quick sprint estimator
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Pick the services you need below to see a rough timeline, then send your selection straight to our contact form.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
                <Clock className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#475569]">
                    Estimated timeline
                  </p>
                  <p className="font-heading text-lg font-bold text-[#0B1120]">
                    {estimatedWeeks}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const selected = selectedIds.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleEstimatorService(service.id)}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                      selected
                        ? "border-[#0B1120] bg-cyan-50/40"
                        : "border-[#E2E8F0] bg-white hover:border-slate-300"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        selected
                          ? "border-[#0B1120] bg-[#0B1120] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1120]">
                        {service.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {service.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
              <p className="text-sm text-[#475569]">
                {selectedIds.length} service{selectedIds.length === 1 ? "" : "s"} selected
              </p>
              <Link
                href={contactHref}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0B1120] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
              >
                <span>Continue with selected services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
