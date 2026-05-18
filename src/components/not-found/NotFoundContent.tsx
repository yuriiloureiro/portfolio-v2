"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <main className="min-h-[calc(100vh-2.25rem)] flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full">
        <div className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span className="text-muted-dark">&lt;!--</span>
          <span className="text-success px-2">404_not_found</span>
          <span className="text-muted-dark">--&gt;</span>
        </div>

        <div className="flex items-baseline gap-4 mb-6">
          <h1 className="font-mono text-7xl md:text-9xl font-bold tracking-tighter text-primary leading-none">
            404
          </h1>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-dark">
            // page.not_found
          </span>
        </div>

        <h2 className="font-mono text-2xl md:text-3xl font-bold tracking-tighter text-foreground mb-4">
          {t.notFound.title}
        </h2>

        <p className="text-muted text-base md:text-lg leading-relaxed mb-10 max-w-lg">
          {t.notFound.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
          >
            <Home size={12} />
            {t.notFound.cta_home}
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-3 rounded-full border border-border text-foreground hover:bg-card-hover transition-colors"
          >
            <ArrowLeft size={12} />
            {t.notFound.cta_work}
          </Link>
        </div>

        <div className="mt-16 font-mono text-xs text-muted-dark border-t border-border pt-6">
          <span className="text-muted">throw new Error</span>
          <span>(</span>
          <span className="text-primary">&quot;Route not found&quot;</span>
          <span>);</span>
        </div>
      </div>
    </main>
  );
}
