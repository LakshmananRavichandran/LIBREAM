import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600">
        404 — Page Not Found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B1120] sm:text-5xl">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-base text-slate-600">
        The page you&apos;re looking for may have been moved or removed. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#0B1120] px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-[#0B1120] transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
        >
          Scope a Build
        </Link>
      </div>
    </main>
  );
}
